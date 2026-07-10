import { Suspense } from "react";
import { Sidebar } from "@/components/dashboard/sidebar";
import { StatCard } from "@/components/dashboard/stat-card";
import { SkillCard } from "@/components/dashboard/skill-card";
import { MissionList } from "@/components/dashboard/mission-list";
import { ChallengeList } from "@/components/dashboard/challenge-list";
import { CoachSummary } from "@/components/dashboard/coach-summary";
import { TemperGauge } from "@/components/ui/temper-gauge";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Flame, Star, Coins, Target } from "lucide-react";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/db";

const FALLBACK_SKILLS = [
  { name: "Self-control", level: 6, xp: 340, xpToNext: 500 },
  { name: "Planning", level: 4, xp: 120, xpToNext: 400 },
  { name: "Focus", level: 5, xp: 260, xpToNext: 450 },
  { name: "Critical thinking", level: 3, xp: 80, xpToNext: 300 },
];

export default async function DashboardPage() {
  const session = await auth();

  const profile = session?.user?.id
    ? await prisma.profile.findUnique({ where: { userId: session.user.id } })
    : null;

  const userSkills = session?.user?.id
    ? await prisma.userSkill.findMany({
        where: { userId: session.user.id },
        include: { skill: true },
        orderBy: { level: "desc" },
      })
    : [];

  const skillsToShow =
    userSkills.length > 0
      ? userSkills.map((us) => ({
          name: us.skill.name,
          level: us.level,
          xp: us.xp,
          xpToNext: us.xpToNext,
        }))
      : FALLBACK_SKILLS;

  const challenges = await prisma.challenge.findMany({
    include: { primarySkill: true },
    orderBy: { createdAt: "asc" },
    take: 6,
  });

  const challengeSummaries = challenges.map((c) => ({
    slug: c.slug,
    title: c.title,
    type: c.type,
    xpReward: c.xpReward,
    skillName: c.primarySkill.name,
  }));

  const displayName = profile?.displayName ?? session?.user?.name ?? "there";
  const streak = profile?.currentStreak ?? 0;
  const coins = profile?.coins ?? 0;
  const level = profile?.level ?? 1;

  return (
    <div className="flex min-h-screen bg-forge-900">
      <Sidebar />

      <main className="flex-1 px-6 py-8 md:px-10">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl font-semibold text-parchment">
                Welcome back, {displayName}
              </h1>
              <p className="mt-1 text-sm text-parchment-dim">
                {userSkills.length > 0
                  ? "Here's where your practice stands today."
                  : "Complete your first challenge to start building your skill tree."}
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Streak" value={`${streak} days`} deltaTone="neutral" icon={Flame} />
            <StatCard label="Level" value={`Level ${level}`} deltaTone="neutral" icon={Star} />
            <StatCard label="Coins" value={coins.toLocaleString()} deltaTone="neutral" icon={Coins} />
            <StatCard label="Accuracy" value="—" deltaTone="neutral" icon={Target} />
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <ChallengeList challenges={challengeSummaries} />

              <div className="mt-6">
                <MissionList />
              </div>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {skillsToShow.map((s) => (
                  <SkillCard key={s.name} {...s} />
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Composure</CardTitle>
                  <CardDescription>Rolling 7-day average</CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center">
                  <TemperGauge value={68} size={200} label="Tempered" />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>AI coach summary</CardTitle>
                </CardHeader>
                <CardContent>
                  {session?.user?.id ? (
                    <Suspense
                      fallback={
                        <p className="text-sm text-parchment-faint">
                          Reading your recent challenges…
                        </p>
                      }
                    >
                      <CoachSummary userId={session.user.id} />
                    </Suspense>
                  ) : (
                    <p className="text-sm text-parchment-dim">
                      Sign in to see your mentor summary.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
