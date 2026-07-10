import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: string;
  delta?: string;
  deltaTone?: "up" | "down" | "neutral";
  icon: LucideIcon;
}

export function StatCard({ label, value, delta, deltaTone = "neutral", icon: Icon }: StatCardProps) {
  return (
    <div className="rounded-panel border border-forge-600 bg-forge-800 p-5 rivet">
      <div className="flex items-center justify-between">
        <span className="text-xs uppercase tracking-[0.12em] text-parchment-faint">
          {label}
        </span>
        <Icon size={16} className="text-ember-400" strokeWidth={1.75} />
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="font-mono text-2xl text-parchment">{value}</span>
        {delta ? (
          <span
            className={cn(
              "text-xs",
              deltaTone === "up" && "text-temper-blue",
              deltaTone === "down" && "text-ember-400",
              deltaTone === "neutral" && "text-parchment-faint"
            )}
          >
            {delta}
          </span>
        ) : null}
      </div>
    </div>
  );
}
