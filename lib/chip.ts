/**
 * The one look for every small button on the site that can be pressed: the filters and the
 * view switch on Research, the shortcuts in the demo, the documentation menus, Replay and
 * Copy SVG. Soft corners set them apart from the round tags, which cannot be pressed.
 */
const BASE = "rounded-lg border px-3 py-1 text-sm transition-colors";
// The outline is kept faint, so the buttons read as soft shapes rather than boxes.
const IDLE = "border-border/40 text-muted hover:border-accent/25 hover:text-accent";
const ACTIVE = "border-accent/20 bg-accent-soft font-medium text-accent";

/** The classes for a button, chosen or not. */
export const chip = (active = false) => `${BASE} ${active ? ACTIVE : IDLE}`;

/**
 * A choice inside a switch, where the frame round the two is the border: the same size and
 * colours, with the corners rounded all round so the chosen one sits in the frame.
 */
export const segment = (active: boolean) =>
  `rounded-[7px] px-3 py-1 text-sm transition-colors ${
    active ? "bg-accent-soft font-medium text-accent" : "text-muted hover:text-accent"
  }`;
