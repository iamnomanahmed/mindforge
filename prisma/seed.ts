import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const SKILLS = [
  { key: "decision-making", name: "Decision making", category: "cognition" },
  { key: "planning", name: "Planning", category: "executive-function" },
  { key: "self-control", name: "Self-control", category: "executive-function" },
  { key: "emotional-regulation", name: "Emotional regulation", category: "emotion" },
  { key: "working-memory", name: "Working memory", category: "cognition" },
  { key: "focus", name: "Focus", category: "attention" },
  { key: "critical-thinking", name: "Critical thinking", category: "cognition" },
  { key: "logic", name: "Logic", category: "cognition" },
  { key: "empathy", name: "Empathy", category: "social" },
  { key: "communication", name: "Communication", category: "social" },
  { key: "creativity", name: "Creativity", category: "cognition" },
  { key: "adaptability", name: "Adaptability", category: "executive-function" },
  { key: "financial-thinking", name: "Financial thinking", category: "planning" },
  { key: "risk-assessment", name: "Risk assessment", category: "planning" },
].map((s) => ({ ...s, description: `Practice and track ${s.name.toLowerCase()}.` }));

async function main() {
  for (const skill of SKILLS) {
    await prisma.skill.upsert({
      where: { key: skill.key },
      update: {},
      create: skill,
    });
  }

  const selfControl = await prisma.skill.findUniqueOrThrow({ where: { key: "self-control" } });
  const communication = await prisma.skill.findUniqueOrThrow({ where: { key: "communication" } });

  const CHALLENGES = [
    {
      slug: "the-interruption",
      title: "The interruption",
      type: "IMPULSE_CONTROL" as const,
      difficulty: 1,
      primarySkillId: selfControl.id,
      xpReward: 40,
      coinReward: 15,
      content: {
        scenario:
          "You're mid-sentence in a team meeting when a coworker cuts you off and takes credit for the idea you were about to explain.",
        context: "Everyone else in the call goes quiet, waiting to see what happens next.",
        pauseSeconds: 4,
        options: [
          {
            key: "snap",
            label: '"That\'s literally what I was just saying — can I finish?"',
            tone: "reactive",
            consequence:
              "The room goes tense. You're right, but the sharpness lands as defensiveness, and the conversation stalls on the interruption instead of the idea.",
            reflectionPrompt: "What would you want to be true about how people remember this moment?",
            skillDelta: 15,
          },
          {
            key: "pause-and-redirect",
            label: '"Good, glad we\'re aligned — let me add the piece I hadn\'t gotten to yet."',
            tone: "paused",
            consequence:
              "You reclaim the thread without attacking anyone. The idea gets finished, and your coworker's contribution stands without needing to be undone.",
            reflectionPrompt: "What made it possible to stay steady instead of reacting in the moment?",
            skillDelta: 30,
          },
          {
            key: "say-nothing",
            label: "Let it go and stay quiet for the rest of the meeting.",
            tone: "reactive",
            consequence:
              "The moment passes, but you leave the call replaying it, and the idea never gets fully explained to the group.",
            reflectionPrompt: "Was staying quiet actually calm, or was it avoidance? What's the difference for you?",
            skillDelta: 10,
          },
        ],
      },
    },
    {
      slug: "the-line-cut",
      title: "Cut in line",
      type: "IMPULSE_CONTROL" as const,
      difficulty: 1,
      primarySkillId: communication.id,
      xpReward: 35,
      coinReward: 10,
      content: {
        scenario:
          "You've been waiting 15 minutes at a busy counter. Someone walks up and steps directly in front of you like you weren't there.",
        pauseSeconds: 3,
        options: [
          {
            key: "confront-loudly",
            label: '"Excuse me?! There\'s a line, obviously."',
            tone: "reactive",
            consequence:
              "They step back, embarrassed, but now everyone's watching an argument instead of two people resolving something small.",
            reflectionPrompt: "What outcome were you actually going for — being right, or getting served fairly?",
            skillDelta: 15,
          },
          {
            key: "calm-assert",
            label: '"Hey, I was actually next — go ahead after me?"',
            tone: "assertive",
            consequence:
              "They apologize and step back. The line moves on without anyone's afternoon getting worse.",
            reflectionPrompt: "How did naming the fact plainly change how they responded?",
            skillDelta: 30,
          },
        ],
      },
    },
  ];

  for (const challenge of CHALLENGES) {
    await prisma.challenge.upsert({
      where: { slug: challenge.slug },
      update: {},
      create: challenge,
    });
  }

  const demoAccounts = [
    { name: "Demo student", email: "student@mindforge.dev", role: "STUDENT" as const },
    { name: "Demo parent", email: "parent@mindforge.dev", role: "PARENT" as const },
    { name: "Demo teacher", email: "teacher@mindforge.dev", role: "TEACHER" as const },
    { name: "Demo admin", email: "admin@mindforge.dev", role: "ADMIN" as const },
  ];

  const passwordHash = await bcrypt.hash("MindForge!1", 12);

  for (const account of demoAccounts) {
    const user = await prisma.user.upsert({
      where: { email: account.email },
      update: {},
      create: {
        name: account.name,
        email: account.email,
        passwordHash,
        role: account.role,
        profile: { create: { displayName: account.name } },
        settings: { create: {} },
        subscription: { create: { plan: "FREE", status: "ACTIVE" } },
      },
    });
    console.log(`Seeded ${account.role}: ${user.email}`);
  }

  console.log("\nDemo password for every seeded account: MindForge!1");
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
