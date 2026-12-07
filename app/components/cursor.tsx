"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

type Preview = { src: string; alt: string };

const FINE = "(hover: hover) and (pointer: fine)";
const subscribe = (onChange: () => void) => {
  const query = matchMedia(FINE);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

/**
 * A small label that follows the pointer over project links ([data-cursor]),
 * opening into the project's screenshot when it has one
 * ([data-preview="slug"]). Mouse and trackpad only: on touch screens and for
 * keyboard users the links work as plain links, and the archive shows the
 * screenshots inline instead. Screenshots load on first use, not with the page.
 */
export function CursorPreview({ previews }: { previews: Record<string, Preview> }) {
  const card = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(subscribe, () => matchMedia(FINE).matches, () => false);
  // `on` toggles visibility; label and slug persist so the card fades out as it was.
  const [view, setView] = useState<{ on: boolean; label: string; slug?: string }>({ on: false, label: "" });
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pos = { x: 0, y: 0, tx: 0, ty: 0, tilt: 0 };
    let raf = 0;
    let current: Element | null = null;

    // Ease toward the pointer and lean slightly into horizontal movement; stop when settled.
    const tick = () => {
      const el = card.current;
      if (!el) return;
      const k = still ? 1 : 0.2;
      const dx = pos.tx - pos.x;
      const dy = pos.ty - pos.y;
      pos.x += dx * k;
      pos.y += dy * k;
      pos.tilt += ((still ? 0 : clamp(dx * 0.06, 3)) - pos.tilt) * 0.2;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${pos.tilt}deg)`;
      raf = Math.abs(dx) + Math.abs(dy) + Math.abs(pos.tilt) > 0.1 ? requestAnimationFrame(tick) : 0;
    };

    // Below-right of the pointer, flipping to the other side near the viewport's edges.
    const aim = (e: PointerEvent, jump: boolean) => {
      const el = card.current;
      if (!el) return;
      const gap = 18;
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      pos.tx = e.clientX + gap + w > innerWidth - 8 ? e.clientX - gap - w : e.clientX + gap;
      pos.ty = e.clientY + gap + h > innerHeight - 8 ? e.clientY - gap - h : e.clientY + gap;
      if (jump) Object.assign(pos, { x: pos.tx, y: pos.ty, tilt: 0 });
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const over = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const next = (e.target as Element).closest("[data-cursor]");
      if (next === current) return;
      const wasHidden = !current;
      current = next;
      if (!next) return setView((v) => ({ ...v, on: false }));
      const slug = next.getAttribute("data-preview") ?? "";
      const has = slug in previews;
      if (has) setArmed(true);
      setView({ on: true, label: next.getAttribute("data-cursor")!, slug: has ? slug : undefined });
      aim(e, wasHidden);
    };
    const move = (e: PointerEvent) => {
      if (current && e.pointerType !== "touch") aim(e, false);
    };
    const hide = () => {
      current = null;
      setView((v) => ({ ...v, on: false }));
    };

    document.addEventListener("pointerover", over);
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    document.addEventListener("click", hide);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.removeEventListener("click", hide);
    };
  }, [enabled, previews]);

  if (!enabled) return null;
  return (
    <div ref={card} aria-hidden className="cursor-card" data-on={view.on ? "" : undefined}>
      <div className="cc-inner">
        <div className="cc-media" data-open={view.slug ? "" : undefined}>
          <div className="overflow-hidden">
            <div className="relative mb-px aspect-[16/10] w-72 overflow-hidden border border-ink bg-surface shadow-[0_22px_44px_-24px_rgb(0_0_0/0.5)]">
              {armed &&
                Object.entries(previews).map(([slug, p]) => (
                  <Image
                    key={slug}
                    src={p.src}
                    alt=""
                    fill
                    sizes="18rem"
                    loading="eager"
                    data-on={view.slug === slug ? "" : undefined}
                    className="cc-img object-cover object-left-top"
                  />
                ))}
            </div>
          </div>
        </div>
        <span className="inline-block bg-ink px-2.5 py-1 text-xs whitespace-nowrap text-paper">
          {view.label || " "}
        </span>
      </div>
    </div>
  );
}

const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));
