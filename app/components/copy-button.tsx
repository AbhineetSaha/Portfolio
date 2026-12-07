"use client";

import { useState } from "react";

/**
 * Copies `text` and says so: the label slides out, "Copied" slides in, and a
 * live region announces it. Both labels share one grid cell, so the button
 * never changes size. If the clipboard is blocked, nothing changes and the
 * text stays visible to copy by hand.
 */
export function CopyButton({
  text,
  label,
  className = "",
}: {
  text: string;
  label: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={className}
      data-done={copied ? "" : undefined}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          // Clipboard blocked (permissions, insecure context): the text stays visible to copy by hand.
        }
      }}
    >
      <span className="swap">
        <span>{label}</span>
        <span aria-hidden>
          <span className="mr-1.5">✓</span>Copied
        </span>
      </span>
      <span className="sr-only" aria-live="polite">
        {copied ? "Copied" : ""}
      </span>
    </button>
  );
}
