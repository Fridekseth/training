"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";
import { createPortal } from "react-dom";

/**
 * A box that slides up at the bottom of a phone's screen, within reach of the thumb, over the
 * page dimmed behind it. A tap on the page behind, Escape, or a link in the box closes it, and
 * the focus goes back to the button that opened it. It is put straight in the body, so nothing
 * it is opened from, such as the bar, which is moved when it slides in, can hold it.
 */
export function BottomSheet({
  open,
  onClose,
  label,
  returnFocus,
  wide,
  className = "",
  children,
}: {
  open: boolean;
  onClose: () => void;
  /** The name of the box, for a screen reader. */
  label: string;
  /** The button that opened the box, which has the focus again when it closes. */
  returnFocus: RefObject<HTMLElement | null>;
  /** A media query from which the box is not used, so it closes when the screen gets that wide. */
  wide: string;
  /** Hides the box from the width where it is not used, such as `sm:hidden`. */
  className?: string;
  children: ReactNode;
}) {
  const [mounted, setMounted] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  // The latest close, so the effects below need not start again when it changes.
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  });

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const shut = () => {
      closeRef.current();
      returnFocus.current?.focus();
    };
    // The page behind does not scroll while the box is open.
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // The page being read, or else the first link, takes the focus, so the keyboard starts in the box.
    const box = panel.current;
    (box?.querySelector<HTMLElement>('[aria-current]') ?? box?.querySelector<HTMLElement>("a, button"))?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        shut();
        return;
      }
      // Tab goes round the box, and not out to the page behind it.
      if (event.key === "Tab" && panel.current) {
        const stops = panel.current.querySelectorAll<HTMLElement>("a, button");
        const first = stops[0];
        const last = stops[stops.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    const media = window.matchMedia(wide);
    const onWide = () => {
      if (media.matches) closeRef.current();
    };
    window.addEventListener("keydown", onKey);
    media.addEventListener("change", onWide);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      media.removeEventListener("change", onWide);
    };
  }, [open, returnFocus, wide]);

  if (!mounted) return null;

  return createPortal(
    <div
      className={`fixed inset-0 z-50 ${open ? "" : "pointer-events-none"} ${className}`}
      inert={!open}
    >
      {/* The page behind, dimmed; a tap on it closes the box. */}
      <div
        aria-hidden
        onClick={() => {
          onClose();
          returnFocus.current?.focus();
        }}
        className={`absolute inset-0 bg-black/40 transition-opacity duration-300 motion-reduce:transition-none ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        // A link in the box goes somewhere, on this page or another, so the box closes with it.
        onClick={(event) => {
          if ((event.target as HTMLElement).closest("a")) onClose();
        }}
        className={`absolute inset-x-3 bottom-3 max-h-[80dvh] overflow-y-auto rounded-2xl border border-border bg-background p-3 shadow-xl transition duration-300 ease-out motion-reduce:transition-none ${
          open ? "translate-y-0 opacity-100" : "translate-y-[calc(100%+1rem)] opacity-0"
        }`}
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        {children}
      </div>
    </div>,
    document.body,
  );
}
