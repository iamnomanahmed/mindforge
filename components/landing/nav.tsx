import Link from "next/link";
import { Button } from "@/components/ui/button";

const LINKS = [
  { href: "#skills", label: "Skills" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-forge-600/70 bg-forge-900/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-ember-500 text-sm font-bold text-forge-950">
            M
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-parchment">
            MindForge
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm text-parchment-dim transition-colors hover:text-parchment"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/login">
            <Button variant="ghost" size="sm">
              Sign in
            </Button>
          </Link>
          <Link href="/signup">
            <Button variant="primary" size="sm">
              Start training
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
