import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";

const MISSIONS = [
  { name: "Impulse control · The interruption", xp: 40, done: true },
  { name: "Planning mission · Ward on a budget", xp: 60, done: true },
  { name: "Bias check · The sunk-cost contract", xp: 35, done: false },
  { name: "Delayed gratification · The bonus split", xp: 45, done: false },
];

export function MissionList() {
  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>Today's missions</CardTitle>
          <CardDescription>2 of 4 complete</CardDescription>
        </div>
        <Badge variant="ember">180 XP available</Badge>
      </CardHeader>
      <CardContent>
        <ul className="space-y-2">
          {MISSIONS.map((m) => (
            <li
              key={m.name}
              className="flex items-center justify-between rounded-md border border-forge-600 bg-forge-700/40 px-4 py-3"
            >
              <div className="flex items-center gap-3">
                <span
                  className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                    m.done
                      ? "border-temper-blue bg-temper-blue/20 text-temper-blue"
                      : "border-forge-500 text-transparent"
                  }`}
                >
                  <Check size={12} strokeWidth={2.5} />
                </span>
                <span
                  className={`text-sm ${
                    m.done ? "text-parchment-faint line-through" : "text-parchment"
                  }`}
                >
                  {m.name}
                </span>
              </div>
              <span className="font-mono text-xs text-parchment-faint">
                +{m.xp} XP
              </span>
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
