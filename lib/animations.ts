import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

/**
 * Single registration point for GSAP plugins. Import `gsap`, `ScrollTrigger`
 * and `useGSAP` from here (client components only) so plugins are never
 * registered twice and never touched on the server.
 */
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export { gsap, ScrollTrigger, useGSAP };

export const EASE = {
  out: "power3.out",
  inOut: "power4.inOut",
  expo: "expo.out",
} as const;

const MOTION_QUERY = "(prefers-reduced-motion: no-preference)";

/**
 * Scroll-driven reveals for any element inside `scope`, driven by data attributes
 * so sections can stay Server Components:
 *
 *   data-reveal            fade + rise in (optional data-reveal-delay="0.2")
 *   data-stagger           children fade + rise in sequence
 *   data-clip              image frame reveals via clip-path (child [data-scale] settles from zoom)
 *   data-parallax="0.08"   element drifts vertically while its parent scrolls through view
 *
 * Everything lives in a gsap.matchMedia context, so it is reverted on unmount and
 * is skipped entirely when the user prefers reduced motion (CSS already shows
 * the final state in that case).
 */
export function initScrollAnimations(scope: Element) {
  const mm = gsap.matchMedia(scope);

  mm.add(MOTION_QUERY, () => {
    const q = <T extends Element = HTMLElement>(sel: string) =>
      gsap.utils.toArray<T>(sel, scope);

    q("[data-reveal]").forEach((el) => {
      gsap.fromTo(
        el,
        { y: 36, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1.1,
          ease: EASE.out,
          delay: Number(el.getAttribute("data-reveal-delay") ?? 0),
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }
      );
    });

    q("[data-stagger]").forEach((el) => {
      gsap.fromTo(
        Array.from(el.children),
        { y: 40, autoAlpha: 0 },
        {
          y: 0,
          autoAlpha: 1,
          duration: 1,
          ease: EASE.out,
          stagger: 0.12,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        }
      );
    });

    q("[data-clip]").forEach((el) => {
      const inner = el.querySelector("[data-scale]");
      const tl = gsap.timeline({
        scrollTrigger: { trigger: el, start: "top 88%", once: true },
      });
      tl.fromTo(
        el,
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 1.3, ease: EASE.inOut }
      );
      if (inner) {
        tl.fromTo(
          inner,
          { scale: 1.25 },
          { scale: 1, duration: 1.8, ease: EASE.out },
          0
        );
      }
    });

    q("[data-parallax]").forEach((el) => {
      const amount = Number(el.getAttribute("data-parallax") ?? 0.08) * 100;
      gsap.fromTo(
        el,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: "none",
          scrollTrigger: {
            trigger: el.parentElement ?? el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    });
  });

  return () => mm.revert();
}
