"use client";

import { useState } from "react";

type Tool = { name: string; used: string[] };
type Selection = { kind: "tool"; name: string } | { kind: "project"; slug: string } | null;

/**
 * Tools and the projects whose stack includes them. Pointing at (or focusing)
 * either side lights up the other; clicking or tapping pins the selection.
 * A sentence under the projects says the same thing in words.
 */
export function StackMap({
  projects,
  groups,
}: {
  projects: { slug: string; name: string }[];
  groups: { label: string; tools: Tool[] }[];
}) {
  const [hovered, setHovered] = useState<Selection>(null);
  const [pinned, setPinned] = useState<Selection>(null);
  const sel = hovered ?? pinned;
  const tools = groups.flatMap((g) => g.tools);
  const nameOf = (slug: string) => projects.find((p) => p.slug === slug)!.name;

  const litProjects =
    sel?.kind === "tool" ? tools.find((t) => t.name === sel.name)!.used : sel ? [sel.slug] : null;
  const litTools =
    sel?.kind === "project" ? tools.filter((t) => t.used.includes(sel.slug)).map((t) => t.name) : sel ? [sel.name] : null;

  const readout =
    sel?.kind === "tool"
      ? `${sel.name}: ${litProjects!.map(nameOf).join(", ")}.`
      : sel?.kind === "project"
        ? `${nameOf(sel.slug)}: ${litTools!.join(", ")}.`
        : "Point at a tool or a project, or select one, to see the other side.";

  const same = (a: Selection, b: Selection) => JSON.stringify(a) === JSON.stringify(b);
  // Hover follows mouse and keyboard focus; touch only pins, so a tap doesn't flash.
  const bind = (s: Selection) => ({
    "aria-pressed": same(pinned, s),
    onPointerEnter: (e: React.PointerEvent) => e.pointerType !== "touch" && setHovered(s),
    onPointerLeave: () => setHovered(null),
    onFocus: () => setHovered(s),
    onBlur: () => setHovered(null),
    onClick: () => setPinned((p) => (same(p, s) ? null : s)),
  });
  const state = (lit: boolean) => (sel === null ? "" : lit ? "border-ink bg-ink text-paper" : "opacity-35");
  const chip =
    "border px-2.5 py-1 text-sm transition-[opacity,background-color,border-color,color] duration-200";

  return (
    <div>
      <div role="group" aria-label="Projects" className="flex flex-wrap gap-2">
        {projects.map((p) => (
          <button
            key={p.slug}
            type="button"
            {...bind({ kind: "project", slug: p.slug })}
            className={`${chip} border-ink/40 font-medium ${state(litProjects?.includes(p.slug) ?? false)}`}
          >
            {p.name}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="mt-4 min-h-[3em] max-w-[62ch] text-sm leading-relaxed text-muted sm:min-h-[1.5em]">
        {readout}
      </p>
      <dl className="mt-6 divide-y divide-rule border-y border-rule">
        {groups.map((g) => (
          <div key={g.label} className="grid gap-x-8 gap-y-3 py-4 sm:grid-cols-[10rem_1fr]">
            <dt className="text-sm text-muted sm:pt-1">{g.label}</dt>
            <dd className="flex flex-wrap gap-2">
              {g.tools.map((t) => (
                <button
                  key={t.name}
                  type="button"
                  {...bind({ kind: "tool", name: t.name })}
                  className={`${chip} border-rule ${state(litTools?.includes(t.name) ?? false)}`}
                >
                  {t.name}
                  <span className="ml-1.5 text-xs tabular-nums opacity-60">
                    {t.used.length}
                    <span className="sr-only">{t.used.length === 1 ? " project" : " projects"}</span>
                  </span>
                </button>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
