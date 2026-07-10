"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";
import { applyXp } from "@/lib/game/leveling";
import { nextStreak } from "@/lib/game/streak";
import { isImpulseControlContent } from "@/lib/game/types";
import { generateReflectionPrompt } from "@/lib/ai/mentor";

export type SubmitChallengeResult =
  | {
      ok: true;
      challengeResultId: string;
      consequence: string;
      reflectionPrompt: string;
      reflectionSource: "ai" | "fallback";
      xpAwarded: number;
      coinsAwarded: number;
      leveledUp: boolean;
      skillName: string;
    }
  | { ok: false; error: string };

export async function submitImpulseControlAttempt(
  challengeId: string,
  chosenOptionKey: string,
  reactionTimeMs: number
): Promise<SubmitChallengeResult> {
  const session = await auth();
  if (!session?.user?.id) {
    return { ok: false, error: "You need to be signed in to complete a challenge." };
  }
  const userId = session.user.id;

  const challenge = await prisma.challenge.findUnique({
    where: { id: challengeId },
    include: { primarySkill: true },
  });

  if (!challenge || !isImpulseControlContent(challenge.content)) {
    return { ok: false, error: "That challenge couldn't be loaded." };
  }

  const option = challenge.content.options.find((o) => o.key === chosenOptionKey);
  if (!option) {
    return { ok: false, error: "That response option is no longer valid." };
  }

  const result = await prisma.$transaction(async (tx) => {
    const challengeResult = await tx.challengeResult.create({
      data: {
        userId,
        challengeId: challenge.id,
        completedAt: new Date(),
        reactionTimeMs,
        chosenOption: chosenOptionKey,
        score: option.tone === "reactive" ? 0 : option.tone === "assertive" ? 100 : 80,
      },
    });

    const existingSkill = await tx.userSkill.findUnique({
      where: { userId_skillId: { userId, skillId: challenge.primarySkillId } },
    });

    const skillState = applyXp(
      {
        level: existingSkill?.level ?? 1,
        xp: existingSkill?.xp ?? 0,
        xpToNext: existingSkill?.xpToNext ?? 300,
      },
      Math.max(0, option.skillDelta)
    );

    await tx.userSkill.upsert({
      where: { userId_skillId: { userId, skillId: challenge.primarySkillId } },
      create: {
        userId,
        skillId: challenge.primarySkillId,
        level: skillState.level,
        xp: skillState.xp,
        xpToNext: skillState.xpToNext,
      },
      update: {
        level: skillState.level,
        xp: skillState.xp,
        xpToNext: skillState.xpToNext,
      },
    });

    const profile = await tx.profile.findUnique({ where: { userId } });
    const streak = nextStreak(profile?.lastActiveAt ?? null, profile?.currentStreak ?? 0);
    const xpAwarded = challenge.xpReward;
    const coinsAwarded = challenge.coinReward;

    await tx.profile.upsert({
      where: { userId },
      create: {
        userId,
        xpTotal: xpAwarded,
        coins: coinsAwarded,
        currentStreak: streak,
        longestStreak: streak,
        lastActiveAt: new Date(),
      },
      update: {
        xpTotal: { increment: xpAwarded },
        coins: { increment: coinsAwarded },
        currentStreak: streak,
        longestStreak: Math.max(streak, profile?.longestStreak ?? 0),
        lastActiveAt: new Date(),
      },
    });

    return { challengeResultId: challengeResult.id, skillState, xpAwarded, coinsAwarded };
  });

  // AI calls are deliberately outside the transaction — network latency
  // shouldn't hold a DB transaction (and its row locks) open.
  const reflection = await generateReflectionPrompt({
    scenario: challenge.content.scenario,
    chosenLabel: option.label,
    tone: option.tone,
    consequence: option.consequence,
    fallbackPrompt: option.reflectionPrompt,
  });

  await prisma.conversation.create({
    data: {
      userId,
      messages: [
        { role: "system", content: `Challenge: ${challenge.title}` },
        { role: "user", content: `Chose: "${option.label}" (${option.tone})` },
        { role: "assistant", content: reflection.text },
      ],
    },
  });

  revalidatePath("/dashboard");

  return {
    ok: true,
    challengeResultId: result.challengeResultId,
    consequence: option.consequence,
    reflectionPrompt: reflection.text,
    reflectionSource: reflection.source,
    xpAwarded: result.xpAwarded,
    coinsAwarded: result.coinsAwarded,
    leveledUp: result.skillState.leveledUp,
    skillName: challenge.primarySkill.name,
  };
}

export async function submitReflection(challengeResultId: string | null, prompt: string, response: string) {
  const session = await auth();
  if (!session?.user?.id) return { ok: false as const };

  await prisma.reflection.create({
    data: {
      userId: session.user.id,
      challengeResultId: challengeResultId ?? undefined,
      prompt,
      response,
    },
  });

  return { ok: true as const };
}
