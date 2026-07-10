import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight } from "lucide-react";

interface ChallengeSummary {
  slug: string;
  title: string;
  type: string;
  xpReward: number;
  skillName: string;
}

const TYPE_LABEL: Record<string, string> = {
  IMPULSE_CONTROL: "Impulse control",
  DELAYED_GRATIFICATION: "Delayed gratification",
  PLANNING_MISSION: "Planning",
  NEGOTIATION: "Negotiation",
};

export function ChallengeList({ challenges }: { challenges: ChallengeSummary[] }) {
  if (challenges.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Playable now</CardTitle>
          <CardDescription>Real challenges, wired to your skill tree</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {challenges.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/dashboard/challenges/${c.slug}`}
                className="flex items-center justify-between rounded-md border border-forge-600 bg-forge-700/40 px-4 py-3 transition-colors hover:border-ember-500/50"
              >
                <div>
                  <p className="text-sm text-parchment">{c.title}</p>
                  <p className="mt-0.5 text-xs text-parchment-faint">
                    {TYPE_LABEL[c.type] ?? c.type} · trains {c.skillName}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant="ember">+{c.xpReward} XP</Badge>
                  <ChevronRight size={16} className="text-parchment-faint" />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
