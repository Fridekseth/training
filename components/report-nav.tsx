"use client";

import { useEffect, useState } from "react";
import { chip } from "@/lib/chip";
import { slugify } from "@/lib/slugify";

/**
 * The headings of the report, as links down the page. The one being read is marked, so the
 * list also shows how far in the reader is. The side menu on a wide screen, a folded list on a narrow one.
 */
export function ReportNav({ headings }: { headings: readonly string[] }) {
  const [current, setCurrent] = useState(slugify(headings[0]));

  useEffect(() => {
    const ids = headings.map(slugify);
    let frame = 0;
    const update = () => {
      frame = 0;
      // The last heading that has passed the line under the header, or the last one at the very bottom.
      const bottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let found = ids[0];
      for (const id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 160) found = id;
      }
      setCurrent(bottom ? ids[ids.length - 1] : found);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [headings]);

  return (
    <nav aria-label="Report" className="text-sm">
      <ul className="space-y-1">
        {headings.map((heading) => {
          const id = slugify(heading);
          const active = id === current;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active ? "location" : undefined}
                className={`inline-block ${chip(active)}`}
              >
                {heading}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
