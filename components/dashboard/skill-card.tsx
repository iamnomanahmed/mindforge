interface SkillCardProps {
  name: string;
  level: number;
  xp: number;
  xpToNext: number;
}

export function SkillCard({ name, level, xp, xpToNext }: SkillCardProps) {
  const pct = Math.min(100, Math.round((xp / xpToNext) * 100));

  return (
    <div className="rounded-panel border border-forge-600 bg-forge-800 p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-parchment">{name}</span>
        <span className="font-mono text-xs text-parchment-faint">Lv {level}</span>
      </div>
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-forge-700">
        <div
          className="h-full rounded-full bg-gradient-to-r from-temper-straw via-ember-500 to-temper-blue"
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="mt-1.5 text-right font-mono text-[11px] text-parchment-faint">
        {xp} / {xpToNext} XP
      </div>
    </div>
  );
}
