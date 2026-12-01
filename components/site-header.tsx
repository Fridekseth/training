"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";
import { PAGE_CONTAINER } from "@/lib/layout";

const NAV = [
  { href: "/research", label: "Research" },
  { href: "/blog", label: "Process" },
  { href: "/prototype", label: "Demo" },
  { href: "/documentation", label: "Documentation" },
  { href: "/report", label: "Report" },
  { href: "/about", label: "About" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLElement>(null);
  /**
   * Over the front page's picture the pill only wraps its contents, and once the picture has
   * scrolled past it opens out to the width of the page. Null is the full width.
   */
  const [snug, setSnug] = useState<number | null>(null);
  // The width is only animated once the page has settled, so the pill does not shrink in view as it loads.
  const [animate, setAnimate] = useState(false);
  // The header waits out of sight until it has its width, and then slides down into place.
  const [entered, setEntered] = useState(false);

  // The header's height, for a page that starts behind it, as the front page's picture does.
  useEffect(() => {
    const element = header.current;
    if (!element) return;
    const set = () =>
      document.documentElement.style.setProperty(
        "--header-height",
        `${element.offsetHeight}px`,
      );
    set();
    const watch = new ResizeObserver(set);
    watch.observe(element);
    return () => watch.disconnect();
  }, []);

  // Before paint, so the pill already has the right width when it first shows.
  useLayoutEffect(() => {
    const hero = document.getElementById("front-hero");
    const box = pill.current;
    const links = nav.current;
    // The words are measured in the site's own font, so the header waits for it before it is
    // measured and comes in; a refresh can paint before the font has loaded. Not more than a second.
    let gone = false;
    const fontsReady = Promise.race([
      document.fonts?.ready ?? Promise.resolve(),
      new Promise((done) => window.setTimeout(done, 1000)),
    ]);
    const enter = () => {
      if (!gone) window.requestAnimationFrame(() => setEntered(true));
    };

    if (!hero || !box || !links) {
      setSnug(null);
      void fontsReady.then(enter);
      return () => {
        gone = true;
      };
    }

    // The width of the pill around its contents: the padding, the logo, the links, the toggle and the gaps between.
    const measure = () => {
      const style = getComputedStyle(box);
      const anchors = links.querySelectorAll("a");
      const first = anchors[0]?.getBoundingClientRect();
      const last = anchors[anchors.length - 1]?.getBoundingClientRect();
      if (!first || !last) return null;
      const gap = parseFloat(style.columnGap) || 0;
      const edges =
        parseFloat(style.paddingLeft) +
        parseFloat(style.paddingRight) +
        parseFloat(style.borderLeftWidth) +
        parseFloat(style.borderRightWidth);
      const logo = (box.firstElementChild as HTMLElement).offsetWidth;
      const toggle = (box.lastElementChild as HTMLElement).offsetWidth;
      return Math.ceil(
        edges + logo + gap + (last.right - first.left) + gap + toggle,
      );
    };

    let visible = true;
    const update = () => {
      // On a phone the links are in the menu, so the pill keeps the full width there.
      const wide = window.matchMedia("(min-width: 640px)").matches;
      setSnug(visible && wide ? measure() : null);
    };
    // The picture counts as passed when its bottom has gone up behind the header.
    const top = header.current?.offsetHeight ?? 68;
    const watch = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        update();
      },
      { rootMargin: `-${top}px 0px 0px 0px` },
    );
    watch.observe(hero);
    // Measured at once, and again in the right font before it comes in.
    update();
    void fontsReady.then(() => {
      if (gone) return;
      update();
      enter();
    });
    // The words can still change size after that, so the pill follows them.
    const sizes = new ResizeObserver(() => update());
    for (const link of links.querySelectorAll("a")) sizes.observe(link);
    const settle = window.setTimeout(() => setAnimate(true), 300);
    window.addEventListener("resize", update);
    return () => {
      gone = true;
      watch.disconnect();
      sizes.disconnect();
      window.clearTimeout(settle);
      window.removeEventListener("resize", update);
    };
  }, [pathname]);

  return (
    <header
      ref={header}
      className={`${entered ? "nav-drop-in" : "nav-waiting"} sticky top-0 z-10 pt-3 pb-1 sm:pt-4`}
    >
      {/* The same container as the page content, so the pill lines up with it. */}
      <div className={PAGE_CONTAINER}>
        {/* A single pill, so the navigation reads as one object on the page. */}
        <div
          ref={pill}
          className="mx-auto flex items-center gap-x-4 overflow-hidden rounded-full border border-accent/30 bg-accent-soft/80 px-4 py-2 backdrop-blur-sm sm:gap-x-6 sm:px-5"
          style={{
            // Lengths at both ends, so the browser can animate between them; a soft, long ease out.
            width: snug === null ? "100%" : `${snug}px`,
            maxWidth: "100%",
            transition: animate ? "width 0.9s cubic-bezier(0.16, 1, 0.3, 1)" : "none",
          }}
        >
          <Link
            href="/"
            className="group flex shrink-0 items-center"
            aria-label="Home"
          >
            <span
              aria-hidden
              className="size-6 bg-accent transition-transform group-hover:scale-110"
              style={{
                maskImage: "url(/prototype/icons/training.svg)",
                WebkitMaskImage: "url(/prototype/icons/training.svg)",
                maskSize: "contain",
                WebkitMaskSize: "contain",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
            />
          </Link>

          {/* On a phone the links do not fit beside the logo, so they are in the menu instead. */}
          <nav
            ref={nav}
            className="hidden flex-1 items-center justify-center sm:flex sm:gap-4 md:gap-7"
          >
            {NAV.map(({ href, label }) => {
              const active =
                pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`py-1 text-[0.95rem] transition-colors ${
                    active
                      ? "font-medium text-accent"
                      : "text-foreground/80 hover:text-accent"
                  }`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Before the toggle, so the toggle stays the last thing in the pill when the width is measured. */}
          <MobileMenu items={NAV} pathname={pathname} />

          <div className="hidden shrink-0 items-center text-accent sm:flex">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
