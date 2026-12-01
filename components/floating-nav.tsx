"use client";

import { useRef, useState } from "react";
import type { ReactNode } from "react";
import { BottomSheet } from "@/components/bottom-sheet";

/**
 * The side menu of a documentation page or the report, on a screen too narrow to have it at the
 * side: a small bar in the bottom right corner, over the page, that opens the menu in a box at
 * the bottom of the screen.
 */
export function FloatingNav({ label, children }: { label: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="fixed right-4 z-40 flex items-center gap-2 rounded-full border border-accent/30 bg-accent-soft/90 py-2.5 pr-4 pl-3.5 text-sm font-medium text-accent shadow-lg backdrop-blur-sm transition-colors hover:bg-accent-soft lg:hidden"
        style={{ bottom: "max(1rem, calc(env(safe-area-inset-bottom) + 0.5rem))" }}
      >
        {/* A list, as the sign for the pages or headings it opens. */}
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          className="size-[18px]"
          aria-hidden="true"
        >
          <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
        </svg>
        {label}
      </button>

      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        label={label}
        returnFocus={button}
        wide="(min-width: 1024px)"
        className="lg:hidden"
      >
        <div className="p-1">{children}</div>
      </BottomSheet>
    </>
  );
}
