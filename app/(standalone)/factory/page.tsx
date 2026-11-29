import type { Metadata } from "next";
import { PrototypeStage } from "@/components/prototype/prototype-stage";

export const metadata: Metadata = {
  title: "Factory monitoring",
  robots: { index: false, follow: false },
};

/**
 * The factory monitoring prototype alone, at the size it was designed at, in the
 * middle of the window on a dark background.
 */
export default function FactoryPage() {
  return (
    // Safe centring: in a window narrower than the screen it starts at the left edge and scrolls, instead of being cut off.
    <div className="flex min-h-full w-max min-w-full items-center-safe justify-center-safe p-4">
      <div style={{ width: 1080, height: 608, flexShrink: 0, overflow: "hidden" }}>
        <PrototypeStage />
      </div>
    </div>
  );
}
