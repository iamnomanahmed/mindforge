const STEPS = [
  {
    step: "Face a scenario",
    copy: "A short, realistic situation: an unfair email, a tempting purchase, a tight deadline. No lecture first.",
  },
  {
    step: "Choose, then reflect",
    copy: "Your AI mentor never says right or wrong. It asks what evidence you weighed and what you'd change.",
  },
  {
    step: "Watch the pattern",
    copy: "Your composure gauge and skill levels move over weeks, tied to your actual decisions — not a quiz score.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-b border-forge-600/70 bg-forge-800/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-display text-3xl font-semibold text-parchment">
          How the training actually works
        </h2>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {STEPS.map((s, i) => (
            <div key={s.step} className="relative border-l border-forge-500 pl-6">
              <span className="absolute -left-[9px] top-0 flex h-4 w-4 items-center justify-center rounded-full bg-ember-500" />
              <div className="font-mono text-xs text-parchment-faint">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="mt-2 font-display text-lg font-semibold text-parchment">
                {s.step}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-parchment-dim">
                {s.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
