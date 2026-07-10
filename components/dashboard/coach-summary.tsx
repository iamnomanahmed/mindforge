import { generateCoachSummary } from "@/lib/ai/mentor";

export async function CoachSummary({ userId }: { userId: string }) {
  const summary = await generateCoachSummary(userId);
  return <p className="text-sm leading-relaxed text-parchment-dim">{summary}</p>;
}
