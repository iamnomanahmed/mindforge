import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PLANS = [
  {
    name: "Apprentice",
    price: "Free",
    period: "",
    features: ["3 challenges a day", "Core skill tree", "Weekly progress email"],
    featured: false,
  },
  {
    name: "Journeyman",
    price: "$12",
    period: "/month",
    features: [
      "Unlimited challenges",
      "Full skill tree + boss battles",
      "AI mentor with decision journal",
      "Adaptive difficulty",
    ],
    featured: true,
  },
  {
    name: "Household",
    price: "$22",
    period: "/month",
    features: [
      "Everything in Journeyman",
      "Up to 5 linked accounts",
      "Parent dashboard",
      "Weekly family summary",
    ],
    featured: false,
  },
];

export function Pricing() {
  return (
    <section id="pricing" className="border-b border-forge-600/70 bg-forge-800/40 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-display text-3xl font-semibold text-parchment">
          Straightforward pricing
        </h2>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PLANS.map((p) => (
            <div
              key={p.name}
              className={cn(
                "rounded-panel border bg-forge-800 p-7",
                p.featured
                  ? "border-2 border-ember-500"
                  : "border-forge-600 rivet"
              )}
            >
              {p.featured ? (
                <span className="mb-4 inline-block rounded-full bg-ember-500/15 px-3 py-1 text-xs font-medium text-ember-300">
                  Most popular
                </span>
              ) : null}
              <h3 className="font-display text-xl font-semibold text-parchment">
                {p.name}
              </h3>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="font-mono text-3xl text-parchment">{p.price}</span>
                <span className="text-sm text-parchment-faint">{p.period}</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-parchment-dim">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-ember-400" />
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                variant={p.featured ? "primary" : "secondary"}
                className="mt-8 w-full"
              >
                {p.price === "Free" ? "Start free" : "Choose plan"}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
