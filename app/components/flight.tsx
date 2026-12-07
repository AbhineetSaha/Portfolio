"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * The page as one flight: a plane takes off from the first section's rule
 * (Takeoff) and lands on the footer's top border at the end (Landing). Both are
 * decorative and hidden from assistive tech. With reduced motion the plane has
 * already left at the top and is parked at the tower at the bottom.
 */

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

/** Put a plane at distance d along path. level: ignore the path's slope and use pitch only. */
function pose(
  el: HTMLElement,
  path: SVGPathElement,
  d: number,
  {
    level = false,
    pitch = 0,
    anchor = [46, 31.5],
  }: { level?: boolean; pitch?: number; anchor?: number[] } = {},
) {
  const L = path.getTotalLength();
  const at = clamp(d, 0, L);
  const a = Math.min(at, L - 0.5);
  const p = path.getPointAtLength(at);
  const p0 = path.getPointAtLength(a);
  const p1 = path.getPointAtLength(a + 0.5);
  const slope = (Math.atan2(p1.y - p0.y, p1.x - p0.x) * 180) / Math.PI;
  el.style.transform = `translate(${p.x - anchor[0]}px, ${p.y - anchor[1]}px) rotate(${(level ? 0 : slope) + pitch}deg)`;
}

/** A side-view airliner in ink. Its main wheels are the anchor point. */
function Airliner() {
  return (
    <svg viewBox="0 0 64 24" className="airliner">
      <path className="b" d="M7.5 12.6 L4 3.2 H8.4 L16.5 12.6 Z" />
      <path className="l" d="M6.4 14.6 L1.8 13.6" />
      <path
        className="b"
        d="M5.8 12.4 H49 C55.6 12.4 60.2 13.6 62.4 15.7 C60.6 17.7 56.2 18.6 50 18.6 H13.5 C9.2 18.6 6.6 16.8 5.8 12.4 Z"
      />
      <path className="w" d="M17 14.9 H46.5" />
      <path className="l" d="M55.4 14.3 L59.2 15.2" />
      <path className="b" d="M28.5 16.9 L21 21.2 H25.4 L37.5 16.6 Z" />
      <rect className="b" x="23.6" y="17.9" width="9" height="3.3" rx="1.65" />
      <g className="gear">
        <path className="l" d="M35 18.6 V22 M52 18.4 V22" />
        <circle className="b" cx="35" cy="22.6" r="1.1" />
        <circle className="b" cx="52" cy="22.6" r="1" />
      </g>
    </svg>
  );
}

const BODY =
  "M18 58 C6 58 4 44 16 41 C14 30 28 24 38 30 C42 16 62 12 72 24 C78 10 104 10 108 28 C120 22 136 30 132 42 C146 42 150 58 136 58 Z";

/** A cloud with depth: back puffs, a lit body, a shaded belly, and curls where it bulges. It drifts sideways. */
function Cloud({
  style,
  className = "",
}: {
  style: Record<string, string>;
  className?: string;
}) {
  return (
    <span className={`cloud ${className}`} style={style as React.CSSProperties}>
      <svg viewBox="0 0 160 70">
        <path
          className="cl-back"
          d="M86 34 C84 10 110 2 120 18 C132 12 148 22 142 36 C152 38 152 50 140 50 Z M10 50 C2 46 6 34 18 36 C20 26 34 24 40 32 Z"
        />
        <path className="cl-body" d={BODY} />
        <path
          className="cl-belly"
          d="M14 58 H140 C136 51 124 49 112 52 C98 48 80 48 66 51 C52 48 34 49 14 58 Z"
        />
        <path
          className="cl-hatch"
          d="M30 57.5 l5 -4.5 M41 57.5 l5 -5 M52 57.5 l5 -5.5 M63 57.5 l5 -5.5 M74 57.5 l5 -6 M85 57.5 l5 -6 M96 57.5 l5 -5.5 M107 57.5 l5 -5 M118 57.5 l5 -4.5"
        />
        <path
          className="cl-curl"
          d="M38 30 C43 37 51 39 58 37 M72 24 C77 33 88 36 97 33 M108 28 C112 35 121 37 128 35 M16 41 C20 47 27 49 33 47"
        />
        <path className="cl-line" d={BODY} />
      </svg>
    </span>
  );
}

/**
 * The sky above the first section's rule. Its bottom edge is that rule, which
 * the plane uses as a runway: a slow roll, rotation, then a climb out to the right.
 */
export function Takeoff() {
  const sky = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const full = useRef<SVGPathElement>(null);
  const trail = useRef<SVGPathElement>(null);
  const plane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced()) return; // it has already left
    const box = sky.current!,
      s = svg.current!,
      path = full.current!,
      tr = trail.current!,
      el = plane.current!;
    let raf = 0;

    const fly = () => {
      const w = box.clientWidth,
        y = box.clientHeight;
      s.setAttribute("viewBox", `0 0 ${w} ${y}`);
      const x0 = 10,
        xl = w * 0.4,
        rise = Math.min(w * 0.32, 440);
      const climb = `C ${xl + w * 0.22} ${y} ${xl + w * 0.46} ${y - rise * 0.32} ${w + 260} ${y - rise}`;
      path.setAttribute("d", `M ${x0} ${y} L ${xl} ${y} ${climb}`);
      tr.setAttribute("d", `M ${xl} ${y} ${climb}`);
      const L = path.getTotalLength(),
        air = tr.getTotalLength(),
        ground = xl - x0;
      tr.style.strokeDasharray = `${air} ${air}`;
      tr.style.strokeDashoffset = `${air}`;
      pose(el, path, 0);
      el.style.opacity = "1";

      let t0: number | undefined;
      const step = (now: number) => {
        t0 ??= now + 700;
        const t = clamp((now - t0) / 3300);
        const d = L * t ** 1.75; // a slow roll, then faster and faster
        pose(el, path, d);
        tr.style.strokeDashoffset = `${air - Math.max(0, d - ground)}`;
        el.classList.toggle("gear-up", d > ground + 90);
        if (t < 1) {
          raf = requestAnimationFrame(step);
          return;
        }
        el.style.opacity = "0";
        tr.classList.add("fade"); // the contrail spreads and thins out
      };
      raf = requestAnimationFrame(step);
    };

    // Take off once the runway is comfortably on screen.
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        fly();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(box.parentElement!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={sky}
      aria-hidden
      className="flight-sky pointer-events-none absolute inset-x-0 bottom-full h-40 lg:h-60"
    >
      <Cloud
        style={{
          right: "6%",
          bottom: "62%",
          width: "150px",
          "--dur": "36s",
          "--dx": "40px",
        }}
      />
      <Cloud
        className="wide-only"
        style={{
          right: "30%",
          bottom: "38%",
          width: "96px",
          "--dur": "28s",
          "--dx": "22px",
        }}
      />
      <Cloud
        style={{
          right: "-3%",
          bottom: "30%",
          width: "110px",
          "--dur": "32s",
          "--dx": "30px",
        }}
      />
      <svg ref={svg} className="absolute inset-0 size-full overflow-visible">
        <path ref={full} fill="none" />
        <path ref={trail} className="contrail" />
      </svg>
      <div ref={plane} className="plane">
        <Airliner />
      </div>
    </div>
  );
}

/** Home page only: the plane lands once, at the end of the flight that took off at the top. */
export function Landing() {
  return usePathname() === "/" ? <Airfield /> : null;
}

/**
 * Sits right on top of the footer, whose top border is the runway: clouds high
 * up, approach lights that blink toward it, a flare and touchdown, and a
 * roll-out to the tower.
 */
function Airfield() {
  const field = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const plane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = field.current!,
      s = svg.current!,
      el = plane.current!;
    const $ = <T extends Element>(sel: string) => s.querySelector<T>(sel)!;
    const approach = $<SVGPathElement>(".approach");
    const puff = $<SVGGElement>(".puff");
    const anchor = [62, 42.5]; // the landing plane is drawn 1.35x larger
    let A = { air: 0, L: 0 },
      raf = 0,
      state: "waiting" | "landing" | "parked" = "waiting";

    const build = () => {
      const w = box.clientWidth,
        h = box.clientHeight,
        g = h + 0.5; // the centre of the footer's 1px border
      s.setAttribute("viewBox", `0 0 ${w} ${h}`);
      const thr = Math.round(w * 0.34),
        td = thr + 56,
        end = w - 64,
        stop = end - 92;
      approach.setAttribute(
        "d",
        `M -170 ${g - h * 0.95} L ${td} ${g} L ${stop} ${g}`,
      );
      $(".lights").innerHTML = [0, 1, 2, 3, 4]
        .map((k) => {
          const x = thr - 24 - (4 - k) * 26;
          return `<g class="alight" style="--k:${k}"><line x1="${x}" x2="${x}" y1="${g}" y2="${g - 11}"/><circle cx="${x}" cy="${g - 13.5}" r="2.2"/></g>`;
        })
        .join("");
      let edges = "";
      for (let x = thr + 20; x < end - 6; x += 38)
        edges += `<circle class="edge" cx="${x}" cy="${g - 4}" r="1.2"/>`;
      $(".edges").innerHTML = edges;
      $(".tower").setAttribute("transform", `translate(${end + 6} ${g - 72})`);
      puff.setAttribute("transform", `translate(${td} ${g - 3})`);
      A = { air: Math.hypot(td + 170, h * 0.95), L: approach.getTotalLength() };
      if (state === "parked") pose(el, approach, A.L, { level: true, anchor });
    };

    const park = () => {
      state = "parked";
      pose(el, approach, A.L, { level: true, anchor });
      el.style.opacity = "1";
      box.classList.add("arrived");
    };

    const land = () => {
      state = "landing";
      el.style.opacity = "1";
      box.classList.add("run");
      const air = 2400,
        roll = 2100;
      let t0: number | undefined;
      const step = (now: number) => {
        t0 ??= now;
        const e = now - t0;
        let d: number, pitch: number;
        if (e < air) {
          const t = e / air;
          d = A.air * t;
          pitch = t < 0.75 ? -3 : -3 - 5 * ((t - 0.75) / 0.25); // flare: nose up just before the wheels touch
        } else {
          const t = clamp((e - air) / roll);
          d = A.air + (A.L - A.air) * (1 - (1 - t) ** 3); // brakes: fast, then slower
          pitch = t < 0.18 ? -8 * (1 - t / 0.18) : 0;
          if (box.classList.contains("run")) {
            box.classList.remove("run");
            puff.classList.add("go");
          }
        }
        pose(el, approach, d, { level: true, pitch, anchor });
        if (e < air + roll) raf = requestAnimationFrame(step);
        else park();
      };
      pose(el, approach, 0, { level: true, pitch: -3, anchor });
      raf = requestAnimationFrame(step);
    };

    build();
    const ro = new ResizeObserver(() => state !== "landing" && build());
    ro.observe(box);
    if (reduced()) {
      park();
      return () => ro.disconnect();
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        land();
      },
      { threshold: 0.6 },
    );
    io.observe(box);
    return () => {
      io.disconnect();
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    // -mb-24 cancels the footer's mt-24, so this box ends exactly on the footer's border.
    <div
      aria-hidden
      className="mx-auto -mb-24 w-full max-w-[76rem] px-5 sm:px-8 print:hidden"
    >
      <div
        ref={field}
        className="airfield pointer-events-none relative mt-16 h-[340px]"
      >
        <Cloud
          className="front"
          style={{
            left: "-6%",
            top: "2%",
            width: "190px",
            "--dur": "34s",
            "--dx": "46px",
          }}
        />
        <Cloud
          className="wide-only"
          style={{
            left: "34%",
            top: "-2%",
            width: "120px",
            "--dur": "46s",
            "--dx": "30px",
          }}
        />
        <Cloud
          style={{
            right: "6%",
            top: "10%",
            width: "170px",
            "--dur": "38s",
            "--dx": "54px",
          }}
        />
        <Cloud
          className="wide-only"
          style={{
            right: "30%",
            top: "30%",
            width: "96px",
            "--dur": "28s",
            "--dx": "24px",
          }}
        />
        <svg ref={svg} className="absolute inset-0 size-full overflow-visible">
          <g className="lights" />
          <g className="edges" />
          <g className="tower">
            <path className="tb" d="M12 72 V31 H18 V72" />
            <path className="tb" d="M5 21 H25 L22.5 31 H7.5 Z" />
            <rect className="win" x="8.2" y="23.2" width="13.6" height="4.8" />
            <path className="tb" d="M7 21 L9.5 16.5 H20.5 L23 21 Z" />
            <path className="tl" d="M15 16.5 V9" />
            <circle className="beacon" cx="15" cy="7.4" r="1.7" />
          </g>
          <g className="puff">
            <circle r="3.5" />
            <circle r="3" cx="-9" />
          </g>
          <path className="approach" fill="none" />
        </svg>
        <div ref={plane} className="plane plane-lg">
          <Airliner />
        </div>
      </div>
    </div>
  );
}
