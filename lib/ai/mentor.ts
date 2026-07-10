import { getGemini } from "@/lib/ai/client";
import { prisma } from "@/lib/db";

// Flash is the model Google's free tier is built around — generous daily
// quota, no card required. Swap to "gemini-2.5-flash-lite" for even higher
// free-tier throughput if you hit rate limits, or "gemini-2.5-pro" for
// noticeably better reasoning (much lower free-tier quota: ~50 req/day).
const MENTOR_MODEL = "gemini-2.5-flash";

const REFLECTION_SYSTEM_PROMPT = `You are the AI mentor inside MindForge, an app for practicing planning, focus, self-control, and decision-making.
Never tell the user their choice was "correct" or "wrong" and never grade it.
Ask exactly one short, specific reflective question (at most two sentences) about the reasoning, evidence, assumptions, or long-term effects behind their choice.
Do not lecture, moralize, or restate what happened. Speak directly to "you". Do not use quotation marks around the question.`;

const COACH_SUMMARY_SYSTEM_PROMPT = `You are the AI mentor inside MindForge. Summarize the user's recent challenge choices in 2-3 sentences: name one real pattern in how they're responding (encouraging or worth working on), and suggest what to focus on next.
Speak directly to "you". Never say a choice was correct/incorrect, and never diagnose a mental health condition or attribute their behavior to a specific cause you weren't told.`;

export interface ReflectionContext {
  scenario: string;
  chosenLabel: string;
  tone: "reactive" | "paused" | "assertive";
  consequence: string;
  fallbackPrompt: string;
}

export interface GeneratedReflection {
  text: string;
  source: "ai" | "fallback";
}

export async function generateReflectionPrompt(
  ctx: ReflectionContext
): Promise<GeneratedReflection> {
  const client = getGemini();
  if (!client) return { text: ctx.fallbackPrompt, source: "fallback" };

  try {
    const response = await client.models.generateContent({
      model: MENTOR_MODEL,
      contents: [
        `Scenario: ${ctx.scenario}`,
        `The person chose: "${ctx.chosenLabel}" — a ${ctx.tone} response.`,
        `What happened next: ${ctx.consequence}`,
        "Ask one reflective question about this choice.",
      ].join("\n"),
      config: {
        systemInstruction: REFLECTION_SYSTEM_PROMPT,
        maxOutputTokens: 80,
        temperature: 0.7,
      },
    });

    const text = response.text?.trim();
    return text ? { text, source: "ai" } : { text: ctx.fallbackPrompt, source: "fallback" };
  } catch (err) {
    console.error("AI mentor: reflection generation failed", err);
    return { text: ctx.fallbackPrompt, source: "fallback" };
  }
}

export async function generateCoachSummary(userId: string): Promise<string> {
  const recentResults = await prisma.challengeResult.findMany({
    where: { userId },
    orderBy: { completedAt: "desc" },
    take: 8,
    include: { challenge: { include: { primarySkill: true } } },
  });

  if (recentResults.length === 0) {
    return "Complete a few challenges and your AI mentor's summary of your patterns will appear here.";
  }

  const client = getGemini();
  if (!client) {
    const count = recentResults.length;
    return `You've completed ${count} challenge${count === 1 ? "" : "s"} recently. Add a GEMINI_API_KEY to your .env to get a personalized summary of your patterns here instead of this placeholder.`;
  }

  const historyLines = recentResults
    .map(
      (r) =>
        `- ${r.challenge.title} (${r.challenge.primarySkill.name}): chose "${r.chosenOption}"`
    )
    .join("\n");

  try {
    const response = await client.models.generateContent({
      model: MENTOR_MODEL,
      contents: `Recent challenge history, most recent first:\n${historyLines}`,
      config: {
        systemInstruction: COACH_SUMMARY_SYSTEM_PROMPT,
        maxOutputTokens: 120,
        temperature: 0.6,
      },
    });

    return response.text?.trim() ?? "No summary available right now — check back after your next challenge.";
  } catch (err) {
    console.error("AI mentor: coach summary generation failed", err);
    return "Your mentor summary couldn't be generated right now — check back after your next challenge.";
  }
}
