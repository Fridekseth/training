import { PAGE_CONTAINER } from "@/lib/layout";
// The About page spans the same width as the other pages, from the left edge of the content.
export default function AboutLayout({ children }: LayoutProps<"/about">) {
  return <div className={`${PAGE_CONTAINER} py-16`}>{children}</div>;
}
