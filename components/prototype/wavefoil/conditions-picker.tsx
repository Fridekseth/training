"use client";

import { segment } from "@/lib/chip";
import { CONDITIONS, type Conditions } from "./conditions";

/** The same toggle, in light text for the dark page the prototype is shown alone on. */
const onDarkSegment = (active: boolean) =>
  `rounded-[7px] px-3 py-1 text-sm transition-colors ${
    active ? "bg-white/15 font-medium text-white" : "text-white/60 hover:text-white"
  }`;

/**
 * Not part of the interface: the prototype has no live sea, so this stands in
 * for it. It sits outside the screen and sets the state of the sea that the
 * decision support page reads.
 */
export function ConditionsPicker({
  value,
  onChange,
  onDark = false,
}: {
  value: Conditions;
  onChange: (next: Conditions) => void;
  onDark?: boolean;
}) {
  return (
    <div
      role="radiogroup"
      aria-label="Simulated sea state"
      className={`mt-4 flex flex-wrap items-center gap-3 text-sm ${onDark ? "text-white/60" : "text-muted"}`}
    >
      <span>Simulated sea state</span>
      {/* The same toggle as the view switch on the research page. */}
      <div
        className={`inline-flex overflow-hidden rounded-lg border ${onDark ? "border-white/15" : "border-border/40"}`}
      >
        {CONDITIONS.map((item) => (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={value === item.id}
            onClick={() => onChange(item.id)}
            className={`cursor-pointer ${(onDark ? onDarkSegment : segment)(value === item.id)}`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
