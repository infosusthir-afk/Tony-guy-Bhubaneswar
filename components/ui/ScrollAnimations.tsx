"use client";

import { useRef } from "react";
import { initScrollAnimations, useGSAP, ScrollTrigger } from "@/lib/animations";

/**
 * Wrap any page (or section group) to activate the data-attribute scroll
 * animations inside it. Children stay Server Components.
 */
export default function ScrollAnimations({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const cleanup = initScrollAnimations(ref.current);
      // Images load lazily and change layout; re-measure once everything is in.
      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener("load", refresh);
      return () => {
        window.removeEventListener("load", refresh);
        cleanup();
      };
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
