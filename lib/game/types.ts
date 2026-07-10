export interface ImpulseControlOption {
  key: string;
  label: string;
  tone: "reactive" | "paused" | "assertive";
  consequence: string;
  reflectionPrompt: string;
  skillDelta: number; // xp delta applied to the challenge's primary skill
}

export interface ImpulseControlContent {
  scenario: string;
  context?: string;
  pauseSeconds: number;
  options: ImpulseControlOption[];
}

export function isImpulseControlContent(value: unknown): value is ImpulseControlContent {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.scenario === "string" &&
    typeof v.pauseSeconds === "number" &&
    Array.isArray(v.options)
  );
}
