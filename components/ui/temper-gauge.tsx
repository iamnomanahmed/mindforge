"use client";

import { cn } from "@/lib/utils";

interface TemperGaugeProps {
  value: number; // 0 (raw / reactive) -> 100 (fully tempered / composed)
  size?: number;
  label?: string;
  sublabel?: string;
  className?: string;
}

const STOPS = [
  { at: 0, color: "#D9B45C" }, // straw - reactive
  { at: 35, color: "#E8792E" }, // ember - warming up
  { at: 68, color: "#7C6BA8" }, // violet - cooling
  { at: 100, color: "#4C7C9E" }, // temper blue - composed
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const angleRad = ((angleDeg - 180) * Math.PI) / 180;
  return { x: cx + r * Math.cos(angleRad), y: cy + r * Math.sin(angleRad) };
}

export function TemperGauge({
  value,
  size = 220,
  label = "Temper",
  sublabel,
  className,
}: TemperGaugeProps) {
  const clamped = Math.max(0, Math.min(100, value));
  const cx = size / 2;
  const cy = size / 2 + size * 0.06;
  const r = size * 0.42;
  const needleAngle = (clamped / 100) * 180; // 0..180 across the semicircle
  const needleTip = polarToCartesian(cx, cy, r * 0.86, needleAngle);
  const gaugeId = `temper-gradient-${size}-${label}`.replace(/\s+/g, "-");

  return (
    <div className={cn("inline-flex flex-col items-center", className)}>
      <svg
        width={size}
        height={size * 0.66}
        viewBox={`0 0 ${size} ${size * 0.62}`}
        role="img"
        aria-label={`${label} gauge at ${Math.round(clamped)} of 100`}
      >
        <defs>
          <linearGradient id={gaugeId} x1="0%" y1="0%" x2="100%" y2="0%">
            {STOPS.map((s) => (
              <stop key={s.at} offset={`${s.at}%`} stopColor={s.color} />
            ))}
          </linearGradient>
        </defs>

        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke="#262019"
          strokeWidth={size * 0.07}
          strokeLinecap="round"
        />
        <path
          d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
          fill="none"
          stroke={`url(#${gaugeId})`}
          strokeWidth={size * 0.07}
          strokeLinecap="round"
          opacity={0.9}
        />

        <line
          x1={cx}
          y1={cy}
          x2={needleTip.x}
          y2={needleTip.y}
          stroke="#F2EAD9"
          strokeWidth={Math.max(2, size * 0.014)}
          strokeLinecap="round"
        />
        <circle cx={cx} cy={cy} r={size * 0.03} fill="#F2EAD9" />
      </svg>

      <div className="-mt-1 text-center">
        <div className="font-mono text-2xl font-medium text-parchment">
          {Math.round(clamped)}
        </div>
        <div className="font-display text-xs uppercase tracking-[0.2em] text-parchment-faint">
          {label}
        </div>
        {sublabel ? (
          <div className="mt-0.5 text-xs text-parchment-dim">{sublabel}</div>
        ) : null}
      </div>
    </div>
  );
}
