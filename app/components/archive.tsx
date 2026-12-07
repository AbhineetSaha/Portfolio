"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { RegisterRow } from "../content";

const kinds = [
  { label: "Everything", pillar: null },
  { label: "Products", pillar: "Products & Platforms" },
  { label: "Tools", pillar: "Developer Tools & Infrastructure" },
  { label: "Research and ML", pillar: "Research & Applied ML" },
  { label: "Small and early", pillar: "Archive" },
] as const;

/** Whole sentences up to ~240 characters; one sentence is always kept. */
function clip(text: string) {
  const sentences = text.split(/(?<=\.)\s/);
  let out = sentences[0];
  for (const s of sentences.slice(1)) {
    if (out.length + s.length > 240) break;
    out += ` ${s}`;
  }
  return out;
}

export type ArchiveRow = RegisterRow & {
  statusText: string;
  /** What the pointer label says: where the row goes. Rows without a link have none. */
  cta?: string;
  /** A real screenshot: a hover preview on desktop, shown inline on touch screens. */
  image?: { src: string; alt: string };
};

/**
 * The register, grouped by year. Server-rendered in full; the filter only
 * hides rows. A row with a link is clickable across its whole width.
 */
export function Archive({ rows }: { rows: ArchiveRow[] }) {
  const [pillar, setPillar] = useState<string | null>(null);
  const [filtered, setFiltered] = useState(false);
  const visible = rows.filter((r) => !pillar || r.pillar === pillar);
  const years = [...new Set(visible.map((r) => r.year))];
  let n = 0;

  return (
    <div>
      <div role="group" aria-label="Filter by kind" className="flex flex-wrap gap-2 text-sm">
        {kinds.map((k) => (
          <button
            key={k.label}
            type="button"
            aria-pressed={pillar === k.pillar}
            onClick={() => {
              setPillar(k.pillar);
              setFiltered(true);
            }}
            className="border border-ink/30 px-3 py-1.5 transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
          >
            {k.label}
            <span className="ml-1.5 tabular-nums opacity-60">
              {rows.filter((r) => !k.pillar || r.pillar === k.pillar).length}
            </span>
          </button>
        ))}
      </div>

      {/* Keyed by filter so the rows re-enter in order after a change (never on first load). */}
      <div key={pillar ?? "all"} className="mt-12 space-y-14">
        {years.map((year) => (
          <section key={year ?? "undated"} className="lg:grid lg:grid-cols-[14rem_1fr] lg:gap-x-12">
            <h2 className="border-t border-ink pt-3 font-mono text-sm tabular-nums lg:sticky lg:top-20 lg:self-start">
              {year ?? "Undated"}
            </h2>
            <ul className="border-t border-ink max-lg:border-t-0">
              {visible
                .filter((r) => r.year === year)
                .map((r) => {
                  const link = r.hasPage ? r.href : r.publicLinks[0]?.href;
                  return (
                    <li
                      key={r.slug}
                      id={r.anchorId}
                      style={{ "--i": n++ } as React.CSSProperties}
                      className={`group relative isolate grid scroll-mt-20 gap-x-8 gap-y-1 border-b border-rule py-4 target:bg-surface md:grid-cols-[13rem_1fr_9rem] ${
                        link
                          ? "before:absolute before:inset-y-0 before:-inset-x-3 before:-z-10 before:bg-surface before:opacity-0 before:transition-opacity before:duration-200 hover:before:opacity-100"
                          : ""
                      } ${filtered ? "row-in" : ""}`}
                    >
                      <p className="font-medium">
                        {link ? (
                          <Link
                            href={link}
                            data-cursor={r.cta}
                            data-preview={r.image ? r.slug : undefined}
                            className="transition-colors after:absolute after:inset-0 group-hover:text-accent"
                          >
                            {r.name}
                            {!r.hasPage && <span aria-hidden className="text-muted"> ↗</span>}
                          </Link>
                        ) : (
                          r.name
                        )}
                        {r.rank !== undefined && (
                          <span className="ml-2 align-middle text-xs font-normal text-accent">featured</span>
                        )}
                      </p>
                      <div className="leading-relaxed text-ink/80">
                        <p>{clip(r.summary)}</p>
                        <p className="mt-1 text-sm text-muted">{r.role}</p>
                        {r.image && (
                          <Image
                            src={r.image.src}
                            alt={r.image.alt}
                            width={960}
                            height={600}
                            sizes="14rem"
                            className="mt-3 hidden w-56 border border-rule touch:block"
                          />
                        )}
                      </div>
                      <p className="text-sm text-muted md:text-right">{r.statusText}</p>
                    </li>
                  );
                })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
