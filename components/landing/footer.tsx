import Link from "next/link";
import { Button } from "@/components/ui/button";

export function CtaFooter() {
  return (
    <>
      <section className="bg-ember-glow py-24 text-center">
        <div className="mx-auto max-w-2xl px-6">
          <h2 className="font-display text-4xl font-semibold text-parchment">
            Your next decision is a rep.
          </h2>
          <p className="mt-4 text-parchment-dim">
            Start with three free challenges today. No credit card.
          </p>
          <Link href="/signup">
            <Button size="lg" className="mt-8">
              Start training free
            </Button>
          </Link>
        </div>
      </section>

      <footer className="border-t border-forge-600/70 bg-forge-900 py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 text-sm text-parchment-faint md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-ember-500 text-xs font-bold text-forge-950">
              M
            </span>
            <span className="font-display text-parchment-dim">MindForge</span>
          </div>
          <p className="max-w-md">
            MindForge is an educational tool for practicing cognitive and
            executive-function skills. It is not a medical device and does
            not provide diagnosis or treatment.
          </p>
          <div className="flex gap-5">
            <Link href="/privacy" className="hover:text-parchment-dim">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-parchment-dim">
              Terms
            </Link>
            <Link href="/contact" className="hover:text-parchment-dim">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </>
  );
}
