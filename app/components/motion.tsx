"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ResumeButton } from "../resume";

const clamp = (v: number, max: number) => Math.max(-max, Math.min(max, v));

/**
 * Scroll reveals ([data-reveal]) and the magnetic pull on primary buttons
 * ([data-magnetic]), wired once per route.
 *
 * The server HTML is always fully visible. After hydration only elements that
 * are still below the fold are held back, so nothing already on screen blinks
 * out, and readers without JavaScript or with reduced motion see everything.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.reveal = "in";
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    // Read every position first, then write: one layout pass, not one per element.
    const below = [...document.querySelectorAll<HTMLElement>("[data-reveal]")].filter(
      (el) => el.getBoundingClientRect().top > innerHeight,
    );
    for (const el of below) {
      el.dataset.reveal = "hold";
      io.observe(el);
    }
    // Keyboard focus never lands on something faded out: the block appears at once, no transition.
    const focus = (e: FocusEvent) => {
      const held = (e.target as Element).closest<HTMLElement>('[data-reveal="hold"]');
      if (!held) return;
      held.dataset.reveal = "";
      io.unobserve(held);
    };
    document.addEventListener("focusin", focus);

    // Magnetic buttons: a few pixels toward the pointer, springing back on leave (CSS transition).
    const magnets = matchMedia("(hover: hover) and (pointer: fine)").matches
      ? [...document.querySelectorAll<HTMLElement>("[data-magnetic]")]
      : [];
    const centres = new WeakMap<HTMLElement, { x: number; y: number }>();
    const enter = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      // The rect includes any translate still easing out; subtract it to get the resting centre.
      const [tx = 0, ty = 0] = getComputedStyle(el).translate.split(" ").map(parseFloat);
      const r = el.getBoundingClientRect();
      centres.set(el, { x: r.left - (tx || 0) + r.width / 2, y: r.top - (ty || 0) + r.height / 2 });
    };
    const move = (e: PointerEvent) => {
      const el = e.currentTarget as HTMLElement;
      const c = centres.get(el);
      if (c) el.style.translate = `${clamp((e.clientX - c.x) * 0.25, 6)}px ${clamp((e.clientY - c.y) * 0.35, 4)}px`;
    };
    const leave = (e: PointerEvent) => {
      (e.currentTarget as HTMLElement).style.translate = "";
    };
    for (const el of magnets) {
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
    }

    return () => {
      io.disconnect();
      document.removeEventListener("focusin", focus);
      for (const el of magnets) {
        el.removeEventListener("pointerenter", enter);
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        el.style.translate = "";
      }
    };
  }, [pathname]);

  return null;
}

/** The homepage section in view ([data-spy]), shown beside the name in the header. */
export function SectionLabel() {
  const pathname = usePathname();
  const [label, setLabel] = useState<string | null>(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll<HTMLElement>("[data-spy]")];
    // A thin band just above the middle of the viewport decides which section is current.
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const i = sections.indexOf(entry.target as HTMLElement);
          const own = sections[i].dataset.spy!;
          if (entry.isIntersecting) setLabel(own);
          // Scrolled back up above this section: the previous one is current again.
          else if (entry.boundingClientRect.top > 0)
            setLabel((current) => (current === own ? (sections[i - 1]?.dataset.spy ?? null) : current));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => {
      io.disconnect();
      setLabel(null);
    };
  }, [pathname]);

  if (!label) return null;
  return (
    <span aria-hidden className="hidden items-center gap-2.5 text-sm whitespace-nowrap text-muted lg:flex">
      <span className="text-rule">/</span>
      <span key={label} className="spy-in">{label}</span>
    </span>
  );
}

/** Header links, with the current page marked for assistive tech and by a drawn underline. */
export function NavLinks({ items }: { items: { label: string; href: string }[] }) {
  const pathname = usePathname();
  return (
    <ul className="flex items-center">
      {items.map((item) => {
        const current =
          !item.href.includes("#") && (pathname === item.href || pathname.startsWith(`${item.href}/`));
        return (
          <li key={item.href} className={item.label === "About" ? "max-sm:hidden" : undefined}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className="nav-link block px-2 py-1.5 text-muted transition-colors hover:text-ink aria-[current=page]:text-ink max-[339px]:px-1.5 sm:px-2.5"
            >
              {item.label}
            </Link>
          </li>
        );
      })}
      <li className="max-sm:hidden">
        <ResumeButton className="nav-link block px-2.5 py-1.5 text-muted transition-colors hover:text-ink" />
      </li>
    </ul>
  );
}
