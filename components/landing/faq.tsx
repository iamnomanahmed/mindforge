const FAQS = [
  {
    q: "Is MindForge a medical or therapeutic product?",
    a: "No. MindForge is an educational and personal-development tool for practicing planning, focus, and decision-making skills. It does not diagnose or treat any condition, and it does not claim to change brain anatomy.",
  },
  {
    q: "Does it replace therapy or coaching?",
    a: "No. Think of it as a skills gym, not a clinic. If you're working through a mental health concern, MindForge can sit alongside professional support, not instead of it.",
  },
  {
    q: "What does the AI mentor actually do?",
    a: "It asks reflective questions after your choices — what evidence you used, what you'd try differently — rather than grading you right or wrong.",
  },
  {
    q: "Can I use this with my kids?",
    a: "Yes. The Household plan adds a parent dashboard with progress and streaks. Parents can't see private AI conversations unless a child chooses to share them.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes, from your account settings, with no retention period.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-b border-forge-600/70 bg-forge-900 py-24">
      <div className="mx-auto max-w-3xl px-6">
        <h2 className="font-display text-3xl font-semibold text-parchment">
          Questions worth answering upfront
        </h2>

        <div className="mt-10 divide-y divide-forge-600">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between font-display text-base font-medium text-parchment">
                {f.q}
                <span className="ml-4 text-ember-400 transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-parchment-dim">
                {f.a}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
