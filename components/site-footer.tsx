import Link from "next/link";
import { PAGE_CONTAINER } from "@/lib/layout";

/** The foot of every page, in the light, see-through teal of the top bar: what the project is. */
export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-accent/30 bg-accent-soft/80">
      <div className={`${PAGE_CONTAINER} py-12`}>
        <div>
          <Link href="/" className="group inline-flex items-center gap-2.5">
            <span
              aria-hidden
              className="size-7 bg-accent transition-transform group-hover:scale-110"
              style={{
                maskImage: "url(/prototype/icons/training.svg)",
                WebkitMaskImage: "url(/prototype/icons/training.svg)",
                maskSize: "contain",
                WebkitMaskSize: "contain",
                maskRepeat: "no-repeat",
                WebkitMaskRepeat: "no-repeat",
              }}
            />
            <span className="text-base font-semibold tracking-tight text-foreground">Learning in OpenBridge</span>
          </Link>
          <p className="mt-4 max-w-md text-sm leading-6 text-muted">
            An interaction design project at the Oslo School of Architecture and Design.
          </p>
          <p className="mt-1 max-w-md text-sm leading-6 text-faint">
            Exploring how training might live inside OpenBridge interfaces.
          </p>
        </div>
      </div>
    </footer>
  );
}
