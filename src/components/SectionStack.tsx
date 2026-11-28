"use client";

import { Children, useLayoutEffect, useRef, type ReactNode } from "react";

export function SectionStack({ children }: { children: ReactNode }) {
  const mainRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const main = mainRef.current;
    if (!main) return;

    // Let long sections scroll to their last item before the next panel covers them.
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        if (entry.target instanceof HTMLElement) {
          entry.target.style.setProperty("--panel-height", `${entry.borderBoxSize[0].blockSize}px`);
        }
      }
    });
    for (const panel of main.children) observer.observe(panel, { box: "border-box" });
    return () => observer.disconnect();
  }, []);

  return (
    <main ref={mainRef} className="isolate flow-root">
      {Children.map(children, (section) => <div className="portfolio-panel">{section}</div>)}
    </main>
  );
}
