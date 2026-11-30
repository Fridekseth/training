import type { Metadata } from "next";
import Report from "@/content/report.mdx";
import { ReportNav } from "@/components/report-nav";
import { PAGE_CONTAINER } from "@/lib/layout";

export const metadata: Metadata = {
  title: "Report",
  description:
    "How can high complexity work environments be taught through the systems themselves?",
};

/** The main headings of the report, in order: the points in the menu. Each matches a `##` in `content/report.mdx`. */
const REPORT_HEADINGS = [
  "Introduction",
  "Background",
  "Method",
  "Visual explorations",
  "State of the art research",
  "Prototyping and user testing",
  "Further iterations and finalization",
  "Result",
  "The learning patterns in light of learning theory",
  "Reflection and conclusion",
  "References",
] as const;

/** Laid out as a component page: the headings at the side, and the text beside them. */
export default function ReportPage() {
  return (
    <div className={`${PAGE_CONTAINER} py-10`}>
      <div className="lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-12">
        {/* Wide screens: the headings stay at the side while the report is read. */}
        <aside className="hidden lg:block">
          <div className="sticky top-24 max-h-[calc(100vh-7rem)] overflow-y-auto pb-6">
            <ReportNav headings={REPORT_HEADINGS} />
          </div>
        </aside>

        <div className="min-w-0">
          {/* Narrow screens: the same list, folded away above the report. */}
          <details className="mb-6 rounded-lg border border-border px-4 py-3 lg:hidden">
            <summary className="cursor-pointer text-sm font-medium text-foreground">
              Contents
            </summary>
            <div className="mt-4">
              <ReportNav headings={REPORT_HEADINGS} />
            </div>
          </details>

          <header className="mb-4 max-w-[46rem]">
            <p className="text-lg tracking-tight text-muted">OpenBridge for learning:</p>
            <h1 className="mt-1 text-3xl font-semibold tracking-tight text-balance text-foreground">
              How can high complexity work environments be taught through the systems themselves?
            </h1>
          </header>

          <article className="max-w-[46rem]">
            <Report />
          </article>
        </div>
      </div>
    </div>
  );
}
