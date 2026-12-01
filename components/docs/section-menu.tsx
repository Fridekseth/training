import Link from "next/link";
import type { SectionItem, SectionKey } from "@/lib/documentation";
import { chip } from "@/lib/chip";

/**
 * The list of the pages in a section, with the one being read marked. It is the
 * side menu on a wide screen and a folded list on a narrow one.
 */
export function SectionMenu({
  section,
  title,
  items,
  current,
  heading = true,
}: {
  section: SectionKey;
  title: string;
  items: SectionItem[];
  current: string;
  /** The link to the section above the list. Left out in the box on a phone, which has its name on the button that opens it. */
  heading?: boolean;
}) {
  return (
    <nav aria-label={title} className="text-sm">
      {heading ? (
        <Link
          href={`/documentation/${section}`}
          className="mb-3 block px-3 font-medium text-foreground transition-colors hover:text-accent"
        >
          {title}
        </Link>
      ) : null}
      {/* Each page its own pill, stacked, so they read as separate pages and not as one long scroll. */}
      <ul className="space-y-1">
        {items.map((item) => {
          const active = item.slug === current;
          return (
            <li key={item.slug}>
              <Link
                href={`/documentation/${section}/${item.slug}`}
                aria-current={active ? "page" : undefined}
                className={`inline-block ${chip(active)}`}
              >
                {item.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
