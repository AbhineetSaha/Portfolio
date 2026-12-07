import { Fragment } from "react";
import type { Attribution, Block as BlockData, Revision } from "./content";

/** A stagger index for [data-reveal] (globals.css reads --i). */
export const order = (i: number) => ({ "--i": i }) as React.CSSProperties;

/**
 * Text split into words that rise out of a mask (`.words` in globals.css).
 * Assistive tech reads the sentence once, from the hidden copy.
 */
export function Words({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {text.split(" ").map((word, i) => (
          <Fragment key={i}>
            {i > 0 && " "}
            <span className="w">
              <span style={{ "--w": i } as React.CSSProperties}>
                {/* A long dotted name ("Cardboard.Trading") may break after its dot on narrow screens. */}
                {word.split(/(?<=\.)(?=.)/).map((part, j) => (
                  <Fragment key={j}>
                    {j > 0 && <wbr />}
                    {part}
                  </Fragment>
                ))}
              </span>
            </span>
          </Fragment>
        ))}
      </span>
    </>
  );
}

/** The page width every route shares. */
export function Container({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[76rem] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

/**
 * A homepage section: its label in a left rail on wide screens (the live
 * site's margin label, kept), stacked above the content on narrow ones. Its
 * top rule draws in from the left, then the label and title follow; the
 * label also names the section in the header while it's in view (data-spy).
 */
export function Section({
  id,
  label,
  title,
  intro,
  children,
}: {
  id?: string;
  label: string;
  title?: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section id={id} data-spy={label} aria-labelledby={id && `${id}-label`} className="mt-24 sm:mt-32">
      <Container>
        <div className="relative pt-5 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-x-12">
          <span aria-hidden data-reveal="" className="draw-x absolute inset-x-0 top-0 h-px bg-ink" />
          <h2
            id={id && `${id}-label`}
            data-reveal=""
            style={order(1)}
            className="text-sm font-medium lg:sticky lg:top-20 lg:self-start"
          >
            {label}
          </h2>
          <div className="mt-6 lg:mt-0">
            {title && (
              <p
                data-reveal=""
                className="words max-w-[24ch] text-(length:--step-3) leading-[1.08] font-medium tracking-[-0.025em] text-balance"
              >
                <Words text={title} />
              </p>
            )}
            {intro && (
              <div
                data-reveal=""
                style={order(2)}
                className={`max-w-[60ch] leading-relaxed text-muted ${title ? "mt-4" : ""}`}
              >
                {intro}
              </div>
            )}
            <div className={title ? "mt-12" : intro ? "mt-8" : ""}>{children}</div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** A labelled prose block. Shared by the project pages and the work log. */
export function Block({
  title,
  children,
}: {
  title?: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      {title && <h2 className="text-(length:--step-1) font-medium tracking-tight">{title}</h2>}
      <div className={`leading-relaxed text-ink/85${title ? " mt-3" : ""}`}>{children}</div>
    </section>
  );
}

export function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-muted" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Content blocks: `h` starts a section; `p` and `ul` render in order. */
export function Blocks({ blocks }: { blocks: BlockData[] }) {
  return (
    <div className="space-y-10">
      {blocks.map((block, i) => (
        <Block key={block.h ?? i} title={block.h}>
          <div className="space-y-4">
            {block.p?.map((p) => <p key={p}>{p}</p>)}
            {block.ul && <List items={block.ul} />}
          </div>
        </Block>
      ))}
    </div>
  );
}

const ownership: Record<Attribution, { label: string; mark: string }> = {
  AS: { label: "Mine", mark: "bg-accent" },
  shared: { label: "Shared", mark: "bg-accent/45" },
  "co-authored": { label: "Co-authored", mark: "bg-accent/45" },
  others: { label: "Not mine", mark: "bg-rule" },
  unresolved: { label: "Not attributed", mark: "border border-dashed border-muted" },
};

/**
 * Who built what, from a project's attribution records. The point is to make
 * the boundary between Abhineet's work and other people's impossible to miss.
 */
export function Ownership({ revisions }: { revisions: Revision[] }) {
  const mine = revisions.filter((r) => r.attribution === "AS").length;
  return (
    <div>
      <div aria-hidden className="flex h-1.5 gap-px">
        {revisions.map((r) => (
          <span key={r.rev} className={`flex-1 ${ownership[r.attribution].mark}`} />
        ))}
      </div>
      <p className="mt-3 text-sm text-muted">
        {mine} of {revisions.length} pieces were mine alone.
      </p>
      <ul className="mt-5 divide-y divide-rule border-y border-rule">
        {revisions.map((r) => {
          const shares = r.credits
            .map((c) =>
              [c.who === "AS" ? "me" : c.who, c.part ?? c.share].filter(Boolean).join(": "),
            )
            .join("; ");
          return (
            <li key={r.rev} className="grid grid-cols-[6.5rem_1fr] gap-x-4 py-3 text-sm sm:grid-cols-[8rem_1fr]">
              <span className="flex items-center gap-2 text-muted">
                <span aria-hidden className={`size-2 shrink-0 ${ownership[r.attribution].mark}`} />
                {ownership[r.attribution].label}
              </span>
              <span className={r.attribution === "others" ? "text-muted" : ""}>
                {r.change}
                {r.attribution === "shared" && shares && (
                  <span className="text-muted"> ({shares})</span>
                )}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
