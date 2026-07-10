const QUOTES = [
  {
    quote:
      "I stopped firing off replies to client emails the second I read them. The pause is a physical habit now.",
    name: "Freelance designer",
    detail: "Impulse control, 11 weeks",
  },
  {
    quote:
      "The negotiation simulator called out that I always cave on the first counter-offer. I hadn't noticed the pattern until it was on a chart.",
    name: "Procurement lead",
    detail: "Negotiation, 6 weeks",
  },
  {
    quote:
      "It never tells my son he's wrong. It asks what he'd try next, and he actually answers instead of shutting down.",
    name: "Parent account",
    detail: "Planning missions",
  },
];

export function Testimonials() {
  return (
    <section className="border-b border-forge-600/70 bg-forge-900 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-display text-3xl font-semibold text-parchment">
          What changes after a few weeks
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {QUOTES.map((q) => (
            <figure
              key={q.name}
              className="rounded-panel border border-forge-600 bg-forge-800 p-6 rivet"
            >
              <blockquote className="text-sm leading-relaxed text-parchment">
                "{q.quote}"
              </blockquote>
              <figcaption className="mt-5 border-t border-forge-600 pt-4 text-xs text-parchment-faint">
                <span className="text-parchment-dim">{q.name}</span> · {q.detail}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
