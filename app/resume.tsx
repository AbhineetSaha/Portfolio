"use client";

import { useRef } from "react";

// Kept here, not in content.ts: this file runs in the browser, and importing content.ts would ship all of it.
const resumePdf = "/Abhineet_Saha_s_Resume.pdf";

/**
 * The résumé PDF in a native <dialog>. showModal() gives the focus trap, the
 * inert background and Esc-to-close for free — none of that is worth
 * reimplementing.
 */
export function ResumeButton({
  className,
  label = "Résumé",
}: {
  className?: string;
  label?: string;
}) {
  const ref = useRef<HTMLDialogElement>(null);

  return (
    <>
      <button
        type="button"
        onClick={() => ref.current?.showModal()}
        className={className}
      >
        {label}
      </button>

      <dialog
        ref={ref}
        aria-label="Résumé"
        // Clicking the backdrop hits the dialog element itself, not its contents.
        onClick={(e) => {
          if (e.target === ref.current) ref.current.close();
        }}
        // `open:flex`, not `flex`: an unconditional display value overrides the
        // UA's `dialog:not([open]) { display: none }` and leaves the dialog
        // rendered inline on page load.
        className="m-auto h-[90dvh] w-[min(56rem,94vw)] flex-col border border-rule bg-paper p-0 text-ink backdrop:bg-ink/50 open:flex"
      >
        <div className="flex items-center justify-between gap-4 border-b border-rule px-5 py-3 text-sm">
          <p className="text-muted">Abhineet Saha, résumé</p>
          <div className="flex gap-5">
            <a
              href={resumePdf}
              download
              className="text-muted transition-colors hover:text-accent"
            >
              Download PDF
            </a>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="text-muted transition-colors hover:text-ink"
            >
              Close
            </button>
          </div>
        </div>

        {/* Inline PDF viewing is unreliable on mobile browsers, so the object
            falls back to a plain link rather than an empty grey box. */}
        <object
          data={resumePdf}
          type="application/pdf"
          className="min-h-0 flex-1 bg-surface"
          aria-label="Résumé, PDF"
        >
          <div className="flex h-full items-center justify-center p-8 text-center">
            <p className="leading-relaxed text-ink/85">
              Your browser won&rsquo;t display the PDF inline.{" "}
              <a href={resumePdf} className="link">
                Open it in a new tab
              </a>
            </p>
          </div>
        </object>
      </dialog>
    </>
  );
}
