import Link from "next/link";
import { ArrowForward } from "@/components/icons";
import { PostCard } from "@/components/post-card";
import { getPosts } from "@/lib/posts";
import { PAGE_CONTAINER } from "@/lib/layout";

export default async function HomePage() {
  const posts = await getPosts();
  // The entries marked `highlight: true` in their front matter, newest first.
  const highlighted = posts.filter((post) => post.highlight);
  // Two cards in a row, with the one marked "main" first.
  const main =
    highlighted.find((post) => post.highlight === "main") ?? highlighted[0];
  const others = highlighted.filter((post) => post !== main);

  return (
    <>
      {/*
        The bridge from the field trip, as big as the screen and starting behind the header, with
        the question of the project in the middle of it. A dark wash keeps the white words legible.
      */}
      <section
        id="front-hero"
        className="relative flex items-center justify-center overflow-hidden"
        style={{
          marginTop: "calc(-1 * var(--header-height, 4.25rem))",
          height: "100svh",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/posts/field-trip/bridge.webp"
          alt="The bridge of a ship with the sea and a mountain coast seen through the windows, and the consoles with screens in the sun"
          className="absolute inset-0 size-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/45" />
        <div className={`${PAGE_CONTAINER} relative text-center text-white`}>
          <p className="text-xl leading-snug tracking-tight text-white/85 sm:text-2xl">
            OpenBridge for learning:
          </p>
          <h1 className="mx-auto mt-2 max-w-4xl text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-[2.8rem]">
            How can high complexity work environments be taught through the
            systems themselves?
          </h1>
        </div>
      </section>

      <div className={`${PAGE_CONTAINER} pt-16 pb-20`}>
        {/* What the project is, beside the drawings from the training language. */}
        <section className="grid items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-[1.05rem] leading-8 text-muted">
              Exploring how documentation, learning and training in complex
              workplaces can move from the classroom into the interface, where
              the work actually happens. This page documents the project as it
              goes, with design decisions, research notes and the reasoning in
              between.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/report"
                className="inline-flex items-center justify-between gap-4 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                Project report
                <ArrowForward className="size-4" />
              </Link>
              <Link
                href="/blog"
                className="inline-flex items-center justify-between gap-4 rounded-lg border border-accent px-4 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent-soft"
              >
                Updates
                <ArrowForward className="size-4" />
              </Link>
              <Link
                href="/research"
                className="inline-flex items-center justify-between gap-4 rounded-lg border border-accent px-4 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent-soft"
              >
                References
                <ArrowForward className="size-4" />
              </Link>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/report/bridge-mockup.webp"
              alt="Two screens on a ship's bridge, by the window: on the left the learning layer's voyage reflection, with a guided step explaining the voyage overview, and on the right the Wavefoil overview"
              className="block aspect-[4/3] w-full object-cover"
            />
          </div>
        </section>

        {/* The outcome of the project: the whole collection on one sheet, beside a way into the documentation. */}
        <section className="mt-16 grid items-center gap-10 border-t border-border pt-16 md:grid-cols-5">
          <Link
            href="/documentation"
            className="dim-at-night group block overflow-hidden rounded-2xl border border-border bg-white md:col-span-3"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/documentation/components-collection.webp"
              alt="The learning layer on one sheet: isometric illustrations, the teal colour ramp, the frames, an explanation box, a toast, a notification, the cursors, a recommended practice button, comment pins, the mode tab and the step menu"
              className="block w-full transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>

          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold tracking-tight text-balance text-foreground">
              Documentation for visual language, components and learning patterns
            </h2>
            <div className="mt-8">
              <Link
                href="/documentation"
                className="inline-flex items-center justify-between gap-4 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
              >
                Documentation
                <ArrowForward className="size-4" />
              </Link>
            </div>
          </div>
        </section>

        {highlighted.length > 0 ? (
          <section className="mt-16 border-t border-border pt-10">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-sm font-semibold text-faint">
                Highlighted entries
              </h2>
              <Link
                href="/blog"
                className="inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-accent"
              >
                All entries
                <ArrowForward className="size-3.5" />
              </Link>
            </div>

            <ol className="mt-4 grid gap-4 sm:grid-cols-2">
              {[main, ...others].slice(0, 2).map((post) => (
                <li key={post.slug}>
                  <PostCard post={post} compact />
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </div>
    </>
  );
}
