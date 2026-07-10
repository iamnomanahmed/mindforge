"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { submitImpulseControlAttempt, submitReflection } from "@/actions/challenges";
import type { ImpulseControlContent } from "@/lib/game/types";
import { Lock, Unlock } from "lucide-react";

type Phase = "pausing" | "ready" | "submitting" | "result" | "reflecting" | "done";

interface Props {
  challengeId: string;
  title: string;
  content: ImpulseControlContent;
}

const TONE_LABEL: Record<string, string> = {
  reactive: "Reactive",
  paused: "Measured",
  assertive: "Assertive",
};

export function ImpulseControlPlayer({ challengeId, title, content }: Props) {
  const [phase, setPhase] = useState<Phase>("pausing");
  const [secondsLeft, setSecondsLeft] = useState(content.pauseSeconds);
  const [startedAt] = useState(() => Date.now());
  const [chosenKey, setChosenKey] = useState<string | null>(null);
  const [outcome, setOutcome] = useState<Awaited<ReturnType<typeof submitImpulseControlAttempt>> | null>(
    null
  );
  const [reflectionText, setReflectionText] = useState("");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (phase !== "pausing") return;
    if (secondsLeft <= 0) {
      setPhase("ready");
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, secondsLeft]);

  const chosenOption = useMemo(
    () => content.options.find((o) => o.key === chosenKey) ?? null,
    [content.options, chosenKey]
  );

  async function handleChoose(key: string) {
    setChosenKey(key);
    setPhase("submitting");
    setError(null);

    const reactionTimeMs = Date.now() - startedAt;
    const result = await submitImpulseControlAttempt(challengeId, key, reactionTimeMs);

    if (!result.ok) {
      setError(result.error);
      setPhase("ready");
      return;
    }

    setOutcome(result);
    setPhase("result");
  }

  async function handleSaveReflection() {
    if (!reflectionText.trim() || !outcome || !("reflectionPrompt" in outcome)) {
      setPhase("done");
      return;
    }
    setPhase("reflecting");
    await submitReflection(outcome.challengeResultId, outcome.reflectionPrompt, reflectionText.trim());
    setPhase("done");
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>Impulse control</CardDescription>
        </div>
        <Badge variant="ember">
          {phase === "pausing" ? `Pause · ${secondsLeft}s` : "Ready"}
        </Badge>
      </CardHeader>

      <CardContent className="space-y-6">
        <div>
          <p className="text-parchment leading-relaxed">{content.scenario}</p>
          {content.context ? (
            <p className="mt-2 text-sm text-parchment-dim">{content.context}</p>
          ) : null}
        </div>

        {phase === "pausing" || phase === "ready" || phase === "submitting" ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-parchment-faint">
              {phase === "pausing" ? (
                <>
                  <Lock size={13} /> The pause is the exercise — responses unlock in {secondsLeft}s
                </>
              ) : (
                <>
                  <Unlock size={13} /> Choose how you respond
                </>
              )}
            </div>

            <div className="grid gap-3">
              {content.options.map((opt) => (
                <button
                  key={opt.key}
                  disabled={phase !== "ready"}
                  onClick={() => handleChoose(opt.key)}
                  className="rounded-md border border-forge-500 bg-forge-700/50 px-4 py-3 text-left text-sm text-parchment transition-colors hover:border-ember-500/60 hover:bg-forge-700 disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {error ? <p className="text-xs text-ember-400">{error}</p> : null}
          </div>
        ) : null}

        {(phase === "result" || phase === "reflecting" || phase === "done") && outcome?.ok && chosenOption ? (
          <div className="space-y-5 border-t border-forge-600 pt-5">
            <div className="flex items-center gap-2">
              <Badge variant={chosenOption.tone === "reactive" ? "neutral" : "blue"}>
                {TONE_LABEL[chosenOption.tone]} response
              </Badge>
              {outcome.leveledUp ? <Badge variant="ember">Level up! {outcome.skillName}</Badge> : null}
            </div>

            <p className="text-sm leading-relaxed text-parchment-dim">{outcome.consequence}</p>

            <div className="flex gap-6 font-mono text-xs text-parchment-faint">
              <span>+{outcome.xpAwarded} XP</span>
              <span>+{outcome.coinsAwarded} coins</span>
            </div>

            {phase !== "done" ? (
              <div>
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-parchment">{outcome.reflectionPrompt}</p>
                  {outcome.reflectionSource === "ai" ? (
                    <Badge variant="violet">AI mentor</Badge>
                  ) : null}
                </div>
                <textarea
                  value={reflectionText}
                  onChange={(e) => setReflectionText(e.target.value)}
                  rows={3}
                  placeholder="Optional — a sentence or two is plenty."
                  className="mt-2 w-full rounded-md border border-forge-500 bg-forge-800 p-3 text-sm text-parchment placeholder:text-parchment-faint focus-visible:border-ember-500 focus-visible:outline-none"
                />
                <div className="mt-3 flex gap-3">
                  <Button size="sm" onClick={handleSaveReflection} disabled={phase === "reflecting"}>
                    {phase === "reflecting" ? "Saving…" : "Save & finish"}
                  </Button>
                  <Button size="sm" variant="ghost" onClick={() => setPhase("done")}>
                    Skip
                  </Button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between">
                <p className="text-sm text-parchment-dim">Nice work — logged to your journal.</p>
                <Link href="/dashboard">
                  <Button size="sm" variant="secondary">
                    Back to dashboard
                  </Button>
                </Link>
              </div>
            )}
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
