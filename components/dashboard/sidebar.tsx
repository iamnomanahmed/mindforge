import Link from "next/link";
import {
  LayoutGrid,
  Swords,
  BookOpen,
  Users,
  Trophy,
  Settings,
} from "lucide-react";
import { SignOutButton } from "@/components/auth/sign-out-button";

const NAV = [
  { href: "/dashboard", label: "Overview", icon: LayoutGrid, active: true },
  { href: "/dashboard/skills", label: "Skill tree", icon: Swords },
  { href: "/dashboard/journal", label: "Decision journal", icon: BookOpen },
  { href: "/dashboard/leaderboard", label: "Leaderboard", icon: Trophy },
  { href: "/dashboard/family", label: "Family", icon: Users },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="hidden w-60 shrink-0 border-r border-forge-600/70 bg-forge-900 px-4 py-6 md:block">
      <Link href="/" className="mb-8 flex items-center gap-2 px-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-ember-500 text-sm font-bold text-forge-950">
          M
        </span>
        <span className="font-display text-lg font-semibold text-parchment">
          MindForge
        </span>
      </Link>

      <nav className="space-y-1">
        {NAV.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                item.active
                  ? "bg-forge-700 text-parchment"
                  : "text-parchment-dim hover:bg-forge-800 hover:text-parchment"
              }`}
            >
              <Icon size={17} strokeWidth={1.75} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-8 rounded-panel border border-forge-600 bg-forge-800 p-4">
        <p className="text-xs text-parchment-dim">
          Role: <span className="text-parchment">Journeyman</span>
        </p>
        <p className="mt-1 text-xs text-parchment-faint">
          Upgrade for boss battles and the full skill tree.
        </p>
      </div>

      <div className="mt-2">
        <SignOutButton />
      </div>
    </aside>
  );
}
