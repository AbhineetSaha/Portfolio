"use client";

import { useId, useState } from "react";

/**
 * Seven runs of the same unchanged code on an idle laptop, from PyxTrace's
 * README (`python benchmarks/overhead.py`). Run 1 is the baseline; each later
 * run is what a CI gate would compare against it.
 */
const wall = [2.06, 2.06, 2.2, 2.04, 2.06, 2.05, 2.17];
const ops = 3196;

const deltas = wall.slice(1).map((ms) => ((ms - wall[0]) / wall[0]) * 100);
const worst = Math.max(...deltas);

// Chart geometry (SVG user units).
const W = 480;
const H = 180;
const zero = 128;
const perPct = 11; // px per percentage point
const gutter = 56; // keeps the threshold label clear of the bars
const slot = (W - gutter) / deltas.length;

export function NoiseDemo() {
  const [threshold, setThreshold] = useState(5);
  const id = useId();
  const failing = deltas.filter((d) => d > threshold).length;
  const thresholdY = zero - threshold * perPct;

  return (
    <figure className="grid-paper border border-rule p-5 sm:p-7">
      <figcaption className="max-w-[58ch] text-sm leading-relaxed text-muted">
        The same unchanged code, run seven times. A timing gate compares each re-run
        with the first and fails anything slower than the threshold. Nothing changed,
        so every failure is a false alarm.
      </figcaption>

      <div className="mt-6 grid gap-x-8 gap-y-6 md:grid-cols-2">
        <div>
          <p className="flex items-baseline justify-between text-sm">
            <span className="font-medium">Wall-clock</span>
            <span className={failing ? "text-accent" : "text-pass"} aria-live="polite">
              {failing ? `${failing} of 6 re-runs fail` : "6 of 6 pass"}
            </span>
          </p>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-3 h-auto w-full overflow-visible"
            role="img"
            aria-label={`Change from run 1, per re-run: ${deltas
              .map((d) => `${d >= 0 ? "+" : ""}${d.toFixed(1)}%`)
              .join(", ")}. Threshold ${threshold}%.`}
          >
            <line x1="0" x2={W} y1={zero} y2={zero} stroke="var(--muted)" strokeWidth="1" />
            {deltas.map((d, i) => {
              const h = Math.abs(d) * perPct;
              const fail = d > threshold;
              return (
                <g key={i}>
                  <rect
                    x={gutter + i * slot + slot * 0.2}
                    width={slot * 0.6}
                    y={d >= 0 ? zero - h : zero}
                    height={Math.max(h, 1.5)}
                    fill={fail ? "var(--accent)" : "var(--muted)"}
                    opacity={fail ? 1 : 0.55}
                    style={{ transition: "fill 150ms" }}
                  />
                  <text
                    x={gutter + i * slot + slot / 2}
                    y={H - 4}
                    textAnchor="middle"
                    className="fill-muted font-mono text-[17px]"
                  >
                    {d >= 0 ? "+" : ""}
                    {d.toFixed(1)}%
                  </text>
                </g>
              );
            })}
            <line
              x1="0"
              x2={W}
              y1={thresholdY}
              y2={thresholdY}
              stroke="var(--accent)"
              strokeDasharray="5 4"
              strokeWidth="1.5"
              style={{ transition: "all 120ms" }}
            />
            <text x="0" y={thresholdY - 7} className="fill-accent font-mono text-[17px]">
              +{threshold}%
            </text>
          </svg>
        </div>

        <div>
          <p className="flex items-baseline justify-between text-sm">
            <span className="font-medium">Operation counts</span>
            <span className="text-pass">6 of 6 pass</span>
          </p>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            className="mt-3 h-auto w-full overflow-visible"
            role="img"
            aria-label={`${ops} operations on every run: zero change at any threshold.`}
          >
            <line x1="0" x2={W} y1={zero} y2={zero} stroke="var(--pass)" strokeWidth="2" />
            {deltas.map((_, i) => (
              <text
                key={i}
                x={gutter + i * slot + slot / 2}
                y={H - 4}
                textAnchor="middle"
                className="fill-muted font-mono text-[17px]"
              >
                {ops.toLocaleString("en")}
              </text>
            ))}
            <text x="0" y={zero - 12} className="fill-pass font-mono text-[17px]">
              {ops.toLocaleString("en")} operations, every run
            </text>
          </svg>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-rule pt-5">
        <label htmlFor={id} className="text-sm">
          Gate threshold
        </label>
        <input
          id={id}
          type="range"
          min={1}
          max={10}
          step={0.5}
          value={threshold}
          onChange={(e) => setThreshold(Number(e.target.value))}
          className="range w-44"
        />
        <output htmlFor={id} className="w-12 font-mono text-sm tabular-nums">
          {threshold}%
        </output>
        <p className="basis-full text-sm leading-relaxed text-muted">
          {failing
            ? `To silence these false alarms the threshold has to go above ${worst.toFixed(1)}%, and then a real ${Math.floor(worst)}% regression passes too.`
            : `No false alarms, but only because the threshold is above ${worst.toFixed(1)}%: a real ${Math.floor(worst)}% regression would pass too.`}
        </p>
      </div>

      <details className="mt-4 text-sm text-muted">
        <summary className="cursor-pointer hover:text-ink">The seven runs</summary>
        <pre className="mt-3 overflow-x-auto font-mono text-xs leading-relaxed text-ink sm:text-[0.71875rem] lg:text-[0.6875rem] xl:text-[0.71875rem]">
{`wall-clock       : ${wall.map((w) => `${w.toFixed(2)}ms`).join("  ")}   → 3.1% spread
operation counts : ${wall.map(() => ops).join("    ")}     → 0.0% spread`}
        </pre>
        <p className="mt-2">
          From PyxTrace&rsquo;s README, <span className="font-mono text-xs">benchmarks/overhead.py</span>.
        </p>
      </details>
    </figure>
  );
}
