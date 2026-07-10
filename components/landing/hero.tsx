import Link from "next/link";
import { Button } from "@/components/ui/button";
import { TemperGauge } from "@/components/ui/temper-gauge";

export function Hero() {
  return (
    <section className="grain relative overflow-hidden border-b border-forge-600/70 bg-ember-glow">
      <div className="mx-auto grid max-w-6xl gap-16 px-6 py-24 md:grid-cols-2 md:items-center md:py-32">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-forge-500 bg-forge-800 px-3 py-1 text-xs uppercase tracking-[0.16em] text-parchment-dim">
            A skills gym for the mind, not a medical app
          </div>

          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight text-parchment md:text-6xl">
            Pause. Choose.
            <br />
            <span className="text-ember-400">Temper</span> your reactions.
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-parchment-dim">
            MindForge turns planning, focus, self-control, and decision-making
            into daily reps — short, game-like challenges with an AI mentor
            that asks better questions instead of giving you answers.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href="/signup">
              <Button size="lg">Start training free</Button>
            </Link>
            <Link href="#how-it-works">
              <Button variant="secondary" size="lg">
                See how it works
              </Button>
            </Link>
          </div>

          <p className="mt-8 max-w-md text-xs leading-relaxed text-parchment-faint">
            MindForge is an educational and personal-development tool. It does
            not diagnose, treat, or claim to change brain anatomy — it gives
            you repeated practice and reflection on real decisions.
          </p>
        </div>

        <div className="flex justify-center md:justify-end">
          <div className="rounded-panel border border-forge-600 bg-forge-800/80 p-8 rivet">
            <TemperGauge
              value={72}
              size={260}
              label="Composure"
              sublabel="Today's average across 6 challenges"
            />
            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-forge-600 pt-5 text-center">
              <div>
                <div className="font-mono text-lg text-parchment">14</div>
                <div className="text-xs text-parchment-faint">day streak</div>
              </div>
              <div>
                <div className="font-mono text-lg text-parchment">8</div>
                <div className="text-xs text-parchment-faint">skills active</div>
              </div>
              <div>
                <div className="font-mono text-lg text-parchment">1,240</div>
                <div className="text-xs text-parchment-faint">XP earned</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
