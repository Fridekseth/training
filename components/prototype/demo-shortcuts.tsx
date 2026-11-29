"use client";

import { chip } from "@/lib/chip";

/**
 * Links next to a demo that take it to a part of it, so the parts worth seeing
 * can be reached without finding the way in the demo itself.
 */
export function DemoShortcuts<T extends string>({
  items,
  active,
  onPick,
  row = false,
  fullSize,
}: {
  /** A page with the demo alone, at the size it was designed at, opened in a new tab. */
  fullSize?: string;
  items: readonly (readonly [id: T, label: string])[];
  /** The one the demo was last sent to, if it is still there. */
  active?: T | null;
  onPick: (id: T) => void;
  /** Laid out in a row, for a demo that has no room beside it. */
  row?: boolean;
}) {
  return (
    <nav aria-label="Shortcuts">
      <p className="m-0 mb-2 text-sm font-medium text-faint">Shortcuts</p>
      <ul
        // Beside a demo they stack; on a narrow screen, where the demo takes the width, they wrap in a row.
        className={`m-0 flex list-none gap-2 p-0 ${row ? "flex-row flex-wrap" : "flex-row flex-wrap md:flex-col md:items-start"}`}
      >
        {items.map(([id, label]) => (
          <li key={id}>
            <button
              type="button"
              onClick={() => onPick(id)}
              aria-current={active === id ? "true" : undefined}
              className={`${chip(active === id)} text-left`}
            >
              {label}
            </button>
          </li>
        ))}
      </ul>
      {fullSize ? (
        <a
          href={fullSize}
          target="_blank"
          rel="noopener noreferrer"
          className={`mt-5 inline-flex items-center gap-1.5 ${chip()}`}
        >
          Open in full size
          <svg viewBox="0 0 16 16" aria-hidden className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 3h7v7M13 3 4 12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      ) : null}
    </nav>
  );
}
