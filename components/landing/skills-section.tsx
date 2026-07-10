import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SKILLS = [
  {
    name: "Impulse control",
    tag: "ember" as const,
    copy: "React to a cutting remark or a cut in line. The response buttons stay locked for a few seconds — the pause is the exercise.",
  },
  {
    name: "Delayed gratification",
    tag: "violet" as const,
    copy: "Choose between a small reward now and a larger one later. MindForge tracks the pattern over months, not moments.",
  },
  {
    name: "Planning",
    tag: "blue" as const,
    copy: "Run a hospital shift, a house move, or a sprint with limited time and people. See where the plan actually breaks.",
  },
  {
    name: "Cognitive bias",
    tag: "ember" as const,
    copy: "Spot anchoring, sunk cost, and framing inside realistic scenarios before they spot you.",
  },
  {
    name: "Emotional regulation",
    tag: "violet" as const,
    copy: "Work through a hard conversation with breathing pacing, reflection prompts, and reframing — no score for speed.",
  },
  {
    name: "Negotiation",
    tag: "blue" as const,
    copy: "Practice against an AI counterpart that remembers what you conceded last time.",
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-forge-600/70 bg-forge-900 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-semibold text-parchment">
            Fourteen skills. One skill tree.
          </h2>
          <p className="mt-3 text-parchment-dim">
            Every challenge levels up a specific, named skill — not a vague
            sense of "mindfulness." Here are six of the fourteen.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((s) => (
            <Card key={s.name}>
              <CardHeader>
                <CardTitle>{s.name}</CardTitle>
                <Badge variant={s.tag}>Skill</Badge>
              </CardHeader>
              <CardContent>
                <CardDescription>{s.copy}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
