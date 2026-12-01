"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { BottomSheet } from "@/components/bottom-sheet";
import { ThemeToggle } from "@/components/theme-toggle";

type Item = { readonly href: string; readonly label: string };

/**
 * The menu on a phone: a button in the bar that opens the pages in a box at the bottom of the
 * screen. The light and dark switch is in the box too, as the bar only holds the logo and this
 * button on a phone.
 */
export function MobileMenu({ items, pathname }: { items: readonly Item[]; pathname: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  // Closed again when the page changes, such as with the browser's back button.
  const [shownPath, setShownPath] = useState(pathname);
  if (pathname !== shownPath) {
    setShownPath(pathname);
    setOpen(false);
  }

  return (
    <>
      <button
        ref={button}
        type="button"
        aria-label="Menu"
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen(true)}
        className="ml-auto flex size-8 items-center justify-center rounded-lg transition-colors hover:bg-accent/10 sm:hidden"
      >
        <span
          aria-hidden
          className="size-6 bg-accent"
          style={{
            maskImage: "url(/prototype/icons/menu-hamburger.svg)",
            WebkitMaskImage: "url(/prototype/icons/menu-hamburger.svg)",
            maskSize: "contain",
            WebkitMaskSize: "contain",
            maskRepeat: "no-repeat",
            WebkitMaskRepeat: "no-repeat",
            maskPosition: "center",
            WebkitMaskPosition: "center",
          }}
        />
      </button>

      <BottomSheet
        open={open}
        onClose={() => setOpen(false)}
        label="Menu"
        returnFocus={button}
        wide="(min-width: 640px)"
        className="sm:hidden"
      >
        <nav id="site-menu" aria-label="Pages">
          <ul className="space-y-0.5">
            {items.map(({ href, label }) => {
              const active = pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`block rounded-xl px-3 py-3 text-lg transition-colors ${
                      active
                        ? "bg-accent-soft font-medium text-accent"
                        : "text-foreground hover:bg-accent-soft/60 hover:text-accent"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* The light and dark switch, with room round it, as the bar on a phone has no room for it. */}
        <div className="mt-3 flex items-center border-t border-border px-4 pt-4 pb-2 text-accent">
          <ThemeToggle />
        </div>
      </BottomSheet>
    </>
  );
}
