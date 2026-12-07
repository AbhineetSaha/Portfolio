import Image from "next/image";
import Link from "next/link";
import { previews, statusBoard } from "../content";
import { NoiseDemo } from "./noise-demo";
import { ResolverDemo } from "./resolver-demo";

/** The hero's check run. Every row links to where the fact can be checked. */
export function StatusBoard() {
  return (
    <div className="border border-ink/80 bg-paper font-mono text-[0.8125rem] leading-relaxed max-[400px]:text-xs">
      <p className="flex items-center justify-between gap-3 border-b border-rule px-4 py-2.5 text-muted max-[400px]:px-3">
        <span>$ check abhineet-saha</span>
        <span aria-hidden>Dec 2026</span>
      </p>
      <ul className="space-y-0.5 px-4 py-3 max-[400px]:px-3">
        {statusBoard.map((row, i) => {
          const external = row.href.startsWith("http");
          const Tag = external ? "a" : Link;
          return (
            <li key={row.name} className="check-row" style={{ "--i": i } as React.CSSProperties}>
              <Tag
                href={row.href}
                className="group -mx-2 grid grid-cols-[1rem_5.75rem_minmax(0,1fr)] items-baseline gap-x-2 px-2 py-1.5 transition-colors hover:bg-surface max-[400px]:grid-cols-[0.875rem_4.75rem_minmax(0,1fr)]"
              >
                <span aria-hidden className="check-mark inline-block text-pass">✓</span>
                <span className="text-muted">{row.status}</span>
                <span>
                  <span className="text-ink [overflow-wrap:anywhere] group-hover:text-accent">{row.name}</span>
                  <span className="block text-muted">{row.detail}</span>
                </span>
              </Tag>
            </li>
          );
        })}
      </ul>
      <p
        className="check-summary border-t border-rule px-4 py-2.5 text-pass max-[400px]:px-3"
        style={{ "--n": statusBoard.length } as React.CSSProperties}
      >
        {statusBoard.length} passed, 0 failed
      </p>
    </div>
  );
}

/**
 * UniRGB itself: the screenshot the project's own site shows. On scroll the
 * image drifts a few pixels inside its frame (globals.css, .parallax-img).
 */
export function UniRgbApp() {
  return (
    <figure>
      <div className="aspect-[960/576] overflow-clip border border-rule bg-[#14161a] shadow-[0_1px_0_var(--rule),0_24px_48px_-28px_rgb(0_0_0/0.45)]">
        <Image
          src={previews.unirgb.src}
          alt={previews.unirgb.alt}
          width={960}
          height={600}
          sizes="(min-width: 1024px) 52rem, 100vw"
          className="parallax-img block h-auto w-full"
        />
      </div>
      <figcaption className="mt-3 text-sm text-muted">
        UniRGB 0.1.0, the screenshot from the project&rsquo;s site. Devices it can control
        are listed apart from those it only monitors; on the right, the colour that was
        requested and what the vendor API confirmed.
      </figcaption>
    </figure>
  );
}

/** UniRGB's privilege boundary, drawn as the path a write takes. */
export function UniRgbGuards() {
  const node = "border border-ink/70 bg-paper px-3 py-2.5 text-sm";
  const guard = "flex gap-2 text-sm leading-snug text-ink/85";
  const lane = "grid content-start gap-3";
  return (
    <figure className="grid-paper border border-rule p-5 sm:p-7">
      <figcaption className="max-w-[60ch] text-sm leading-relaxed text-muted">
        How a lighting write reaches the hardware. Everything left of the line runs as
        you; only the helper on the right can touch the RAM controllers&rsquo; bus.
      </figcaption>
      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_auto_1fr]">
        <div className={lane}>
          <p className="text-xs text-muted">Unprivileged</p>
          <div className={node}>
            Tk window and tray app
            <span className="block text-xs text-muted">Python standard library only</span>
          </div>
          <div className={node}>
            Device adapters over HID
            <span className="block text-xs text-muted">mouse, keyboard, MSI controller, pump display</span>
          </div>
          <p className={guard}>
            <span aria-hidden className="text-accent">⊘</span>
            The pump display shares a chip with other gadgets, so nothing is sent until
            you confirm it&rsquo;s your cooler.
          </p>
          <p className={guard}>
            <span aria-hidden className="text-accent">⊘</span>
            A test fails the build if any SMBus primitive appears in the app package.
          </p>
        </div>

        <div aria-hidden className="hidden w-px bg-ink/70 md:block" />

        <div className={lane}>
          <p className="text-xs text-muted">Elevated, optional</p>
          <div className={node}>
            Named pipe
            <span className="block text-xs text-muted">a fixed list of requests; only you and SYSTEM can open it</span>
          </div>
          <div className={node}>
            Hardware helper
            <span className="block text-xs text-muted">exits after 60 seconds idle</span>
          </div>
          <div className={node}>
            PawnIO driver, then SMBus
            <span className="block text-xs text-muted">RAM lighting, CPU temperature</span>
          </div>
          <p className={guard}>
            <span aria-hidden className="text-accent">⊘</span>
            Memory-configuration and power-controller addresses are fenced off and can&rsquo;t
            be addressed.
          </p>
          <p className={guard}>
            <span aria-hidden className="text-accent">⊘</span>
            Every transfer holds the system-wide SMBus mutex.
          </p>
        </div>
      </div>
    </figure>
  );
}

/**
 * Cardboard's split between the owner's platform and Abhineet's additions.
 * Every item is commit-verified; screenshots wait for the owner's permission.
 */
export function CardboardOwnership() {
  const node = "border px-3 py-2 text-sm leading-snug";
  const lanes = [
    {
      label: "The owner's platform",
      tone: "border-rule bg-paper text-ink/70",
      items: [
        "Rust compiled to WebAssembly, rendered with Leptos on Cloudflare Workers",
        "A separate D1 database per game, with import-integrity checks",
        "The release pipeline and the original sitemap pipeline",
        "Caching and privacy hardening on the shop routes",
        "The v2 deck workspace",
      ],
    },
    {
      label: "What I added",
      tone: "border-ink/70 bg-paper",
      items: [
        "Pokémon: importer, host, set pages, search and sitemaps",
        "Deck rules, one function shared by server and browser",
        "The deck builder, in TypeScript and then in Rust",
        "The shop atlas, built from OpenStreetMap",
        "Audit fixes: rate limiting, HSTS, schema baseline, index test",
      ],
    },
  ];
  return (
    <figure className="grid-paper border border-rule p-5 sm:p-7">
      <figcaption className="max-w-[60ch] text-sm leading-relaxed text-muted">
        Who built what on Cardboard. The platform and most of its code are the
        owner&rsquo;s.
      </figcaption>
      <div className="mt-6 grid gap-6 md:grid-cols-[1fr_auto_1fr]">
        {lanes.map((lane, i) => (
          <div key={lane.label} className={`grid content-start gap-2.5 ${i === 1 ? "md:col-start-3" : ""}`}>
            <p className="text-xs text-muted">{lane.label}</p>
            {lane.items.map((item) => (
              <p key={item} className={`${node} ${lane.tone}`}>{item}</p>
            ))}
          </div>
        ))}
        <div aria-hidden className="hidden w-px bg-ink/70 md:col-start-2 md:row-start-1 md:block" />
      </div>
    </figure>
  );
}

/** PyxTrace's own recording of 4.0.0 catching a regression. */
export function PyxTraceDemo() {
  return (
    <figure>
      <video
        className="block w-full border border-rule bg-[#0d1117]"
        controls
        muted
        loop
        playsInline
        preload="none"
        poster="/work/pyxtrace-demo-poster.jpg"
        width={1240}
        height={680}
        aria-label="An ordinary pytest test, a change on a branch, and pyxtrace diff main HEAD tying the regression to the changed function"
      >
        <source src="/work/pyxtrace-demo.mp4" type="video/mp4" />
      </video>
      <figcaption className="mt-3 text-sm text-muted">
        The project&rsquo;s own demo: an ordinary pytest test, a change on a branch, and{" "}
        <span className="font-mono text-xs">pyxtrace diff main HEAD</span> tying the
        regression to the function that changed.
      </figcaption>
    </figure>
  );
}

/** LinguaLens's services, in the order a photo passes through them. */
export function LinguaLensPipeline() {
  const stages = [
    ["Gateway", ":8000", "takes the upload, calls each stage in order"],
    ["Detection", ":8001", "Tesseract word boxes"],
    ["Recognition", ":8002", "Tesseract with language fallback, or one Gemini call for all boxes"],
    ["Translation", ":8003", "one batched Gemini call"],
    ["Overlay", ":8004", "fills each box from its surroundings, fits the font by binary search"],
  ];
  return (
    <figure className="grid-paper border border-rule p-5 sm:p-7">
      <ol className="relative space-y-3 before:absolute before:top-3 before:bottom-3 before:left-[0.3125rem] before:w-px before:bg-ink/40">
        {stages.map(([name, port, does]) => (
          <li key={name} className="relative grid grid-cols-[0.75rem_1fr] gap-x-4">
            <span aria-hidden className="mt-1.5 size-2.5 border border-ink bg-paper" />
            <div className="border border-ink/70 bg-paper px-3 py-2.5 text-sm">
              <p className="flex items-baseline justify-between gap-3">
                <span className="font-medium">{name}</span>
                <span className="font-mono text-xs text-muted">{port}</span>
              </p>
              <p className="mt-0.5 text-xs leading-snug text-muted">{does}</p>
            </div>
          </li>
        ))}
      </ol>
      <figcaption className="mt-5 text-sm leading-relaxed text-muted">
        Five FastAPI services with strict Pydantic schemas. A start script brings each
        one up only after the previous one passes its health check.
      </figcaption>
    </figure>
  );
}

/**
 * Each featured project's evidence, shown where a reader would otherwise have
 * to imagine it. Screenshots wait for each owner's permission.
 */
const specimens: Record<string, React.ReactNode> = {
  "median-cms": <ResolverDemo />,
  pyxtrace: <NoiseDemo />,
  unirgb: (
    <div className="space-y-10">
      <UniRgbApp />
      <UniRgbGuards />
    </div>
  ),
  lingualens: <LinguaLensPipeline />,
  "cardboard-trading": <CardboardOwnership />,
};

export const hasSpecimen = (slug: string) => Object.hasOwn(specimens, slug);

export function Specimen({ slug }: { slug: string }) {
  return hasSpecimen(slug) ? specimens[slug] : null;
}
