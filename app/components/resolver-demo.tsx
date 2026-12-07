"use client";

import { useState } from "react";

/**
 * An illustration of the MedianCMS route-rename resolver. The threshold (90)
 * and the min() rule are the shipped design; the documents and scores below
 * are made up for the demo, and the match reasons are the mechanisms the
 * resolver really has (primary slug, alias fields, spelling tolerance,
 * positional fallback).
 */
const THRESHOLD = 90;

const bindings: {
  doc: string;
  params: { name: string; score: number; why: string }[];
}[] = [
  {
    doc: "Shipping Postgres migrations safely",
    params: [
      { name: "topic", score: 100, why: "exact" },
      { name: "postSlug", score: 100, why: "exact" },
    ],
  },
  {
    doc: "Tenancy isn't a feature you finish",
    params: [
      { name: "topic", score: 100, why: "exact" },
      { name: "postSlug", score: 94, why: "alias field" },
    ],
  },
  {
    doc: "Notes from the Sanity migration",
    params: [
      { name: "topic", score: 100, why: "exact" },
      { name: "postSlug", score: 82, why: "near-miss spelling" },
    ],
  },
  {
    doc: "Release notes, July",
    params: [
      { name: "topic", score: 70, why: "by position only" },
      { name: "postSlug", score: 100, why: "exact" },
    ],
  },
];

type Rule = "min" | "avg";

const combine = (scores: number[], rule: Rule) =>
  rule === "min"
    ? Math.min(...scores)
    : Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);

export function ResolverDemo() {
  const [rule, setRule] = useState<Rule>("min");
  const rows = bindings.map((b) => {
    const scores = b.params.map((p) => p.score);
    const score = combine(scores, rule);
    const auto = score >= THRESHOLD;
    const risky = auto && Math.min(...scores) < THRESHOLD;
    return { ...b, score, auto, risky };
  });
  const autoCount = rows.filter((r) => r.auto).length;
  const riskyCount = rows.filter((r) => r.risky).length;

  return (
    <figure className="grid-paper border border-rule p-5 sm:p-7">
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-sm">
        <span className="text-muted line-through decoration-muted/60">/blog/[category]/[slug]</span>
        <span aria-hidden className="text-muted">→</span>
        <span>/articles/[topic]/[postSlug]</span>
      </div>
      <figcaption className="mt-3 max-w-[60ch] text-sm leading-relaxed text-muted">
        An editor renames a route. Every page bound to the old parameters has to be
        re-bound to the new ones. Each parameter gets a confidence score; at {THRESHOLD} or
        above the binding is re-bound on its own, below that a person reviews it.
      </figcaption>

      <fieldset className="mt-6">
        <legend className="text-sm">Combine a binding&rsquo;s parameter scores with</legend>
        <div className="mt-2 inline-flex border border-ink text-sm">
          {(
            [
              ["min", "Minimum (what shipped)"],
              ["avg", "Average"],
            ] as const
          ).map(([value, label]) => (
            <label
              key={value}
              className={`cursor-pointer px-3 py-1.5 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-accent ${
                rule === value ? "bg-ink text-paper" : "hover:bg-ink/5"
              }`}
            >
              <input
                type="radio"
                name="resolver-rule"
                value={value}
                checked={rule === value}
                onChange={() => setRule(value)}
                className="sr-only"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <ul className="mt-6 divide-y divide-rule border-y border-rule">
        {rows.map((r) => (
          <li key={r.doc} className="grid gap-3 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
            <div>
              <p className="text-sm font-medium">{r.doc}</p>
              <p className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-muted">
                {r.params.map((p) => (
                  <span key={p.name}>
                    {p.name}{" "}
                    <span className={p.score < THRESHOLD ? "text-accent" : "text-ink"}>{p.score}</span>{" "}
                    <span className="font-sans">({p.why})</span>
                  </span>
                ))}
              </p>
            </div>
            <div className="flex items-center gap-3 text-sm sm:justify-end">
              <span className="font-mono tabular-nums text-muted">
                {rule === "min" ? "min" : "avg"} {r.score}
              </span>
              <span
                className={`w-36 border px-2 py-1 text-center text-xs ${
                  r.risky
                    ? "border-accent bg-accent text-paper"
                    : r.auto
                      ? "border-pass text-pass"
                      : "border-ink/40"
                }`}
              >
                {r.risky ? "Re-bound, unchecked" : r.auto ? "Re-bound" : "Sent to review"}
              </span>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-5 text-sm leading-relaxed" aria-live="polite">
        {rule === "min"
          ? `${autoCount} re-bound on their own, ${rows.length - autoCount} sent to a person. One uncertain parameter is enough to stop a binding.`
          : `${autoCount} re-bound on their own, and ${riskyCount} of them rests on a parameter scored below ${THRESHOLD}. Averaging let a confident parameter hide an uncertain one. If it's wrong, a published page quietly stops resolving.`}
      </p>
      <p className="mt-3 text-xs text-muted">
        Illustration: the documents and scores are made up. The threshold and the
        minimum rule are the shipped design.
      </p>
    </figure>
  );
}
