import Link from "next/link";
import type { ComponentDoc } from "@/lib/component-docs";
import { chip } from "@/lib/chip";

/**
 * The list of every component, with the one being read
 * marked. It is the side menu on a wide screen and a folded list on a narrow one.
 */
export function DocNav({
  docs,
  current,
  heading = true,
}: {
  docs: ComponentDoc[];
  current?: string;
  /** The link to all components above the list. Left out in the box on a phone, which has its name on the button that opens it. */
  heading?: boolean;
}) {
  return (
    <nav aria-label="Components" className="text-sm">
      {heading ? (
        <Link
          href="/documentation/components"
          className={`mb-3 block px-3 font-medium transition-colors hover:text-accent ${
            current ? "text-foreground" : "text-accent"
          }`}
        >
          All components
        </Link>
      ) : null}

      {/* Each page its own pill, stacked, so they read as separate pages and not as one long scroll. */}
      <ul className="space-y-1">
        {docs.map((doc) => {
          const active = doc.slug === current;
          return (
            <li key={doc.slug}>
              <Link
                href={`/documentation/components/${doc.slug}`}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-2 ${chip(active)}`}
              >
                <span>{doc.title}</span>
                {doc.status === "planned" ? (
                  <span
                    aria-label="Planned"
                    className="size-1.5 rounded-full border border-faint"
                  />
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
