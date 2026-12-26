"use client";

import { useRef } from "react";
import { gsap, useGSAP, EASE } from "@/lib/animations";
import { images } from "@/lib/images";
import Button from "@/components/ui/Button";
import EditorialImage from "@/components/ui/EditorialImage";
import Logo from "@/components/ui/Logo";

const INTRO_KEY = "tg-intro-seen";

/**
 * Cinematic hero: page-entrance curtain → image scale reveal → masked line
 * reveal → supporting copy. The curtain plays once per browser session.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(root.current ?? undefined);

      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          if (ctx.conditions?.reduce) {
            gsap.set("[data-hero-line]", { yPercent: 0, clearProps: "transform" });
            gsap.set("[data-hero-fade]", { autoAlpha: 1 });
            return;
          }

          let seen = false;
          try {
            seen = sessionStorage.getItem(INTRO_KEY) === "1";
            sessionStorage.setItem(INTRO_KEY, "1");
          } catch {
            /* storage unavailable: always play */
          }

          const tl = gsap.timeline({ defaults: { ease: EASE.out } });

          // Image starts zoomed; it settles while everything else reveals.
          // Re-state the CSS pre-hide in GSAP's own terms (yPercent), otherwise GSAP
          // reads the CSS translate as pixels and yPercent: 0 would not clear it.
          gsap.set("[data-hero-line]", { y: 0, yPercent: 112 });
          gsap.set("[data-hero-image]", { scale: 1.3 });
          gsap.set("[data-hero-fade]", { autoAlpha: 0, y: 24 });
          gsap.set("[data-intro-curtain]", { autoAlpha: seen ? 0 : 1 });

          if (!seen) {
            tl.fromTo(
              "[data-intro-logo]",
              { autoAlpha: 0, y: 20 },
              { autoAlpha: 1, y: 0, duration: 0.8 }
            )
              .to("[data-intro-logo]", { autoAlpha: 0, duration: 0.5 }, "+=0.45")
              .to(
                "[data-intro-curtain]",
                { yPercent: -100, duration: 1.1, ease: EASE.inOut },
                "-=0.2"
              )
              .set("[data-intro-curtain]", { autoAlpha: 0 });
          }

          const start = seen ? 0 : ">-0.7";
          tl.to(
            "[data-hero-image]",
            { scale: 1, duration: 2.4, ease: "power2.out" },
            start
          )
            .to(
              "[data-hero-line]",
              { yPercent: 0, duration: 1.2, stagger: 0.14, ease: EASE.expo },
              "<0.25"
            )
            .to(
              "[data-hero-fade]",
              { autoAlpha: 1, y: 0, duration: 1, stagger: 0.1 },
              "<0.45"
            );

          // Subtle parallax: the photo drifts down slower than the page scrolls.
          gsap.to("[data-hero-parallax]", {
            yPercent: 14,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
          gsap.to("[data-hero-content]", {
            yPercent: -8,
            autoAlpha: 0.2,
            ease: "none",
            scrollTrigger: {
              trigger: root.current,
              start: "top top",
              end: "bottom 30%",
              scrub: true,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: root }
  );

  return (
    <section
      ref={root}
      aria-labelledby="hero-heading"
      className="relative isolate flex h-svh min-h-160 w-full items-end overflow-hidden bg-ink text-paper"
    >
      {/* Page-entrance curtain */}
      <div
        data-intro-curtain
        aria-hidden
        className="pointer-events-none invisible absolute inset-0 z-30 flex items-center justify-center bg-ink"
      >
        <div data-intro-logo className="w-52 sm:w-72">
          <Logo tone="light" asLink={false} className="w-full" priority />
        </div>
      </div>

      {/* Photography */}
      <div data-hero-parallax className="absolute inset-x-0 top-[-7%] bottom-[-7%] -z-10">
        <div data-hero-image className="absolute inset-0 will-change-transform">
          <EditorialImage image={images.hero} sizes="100vw" priority />
        </div>
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_top,rgba(5,5,5,0.88)_0%,rgba(5,5,5,0.35)_45%,rgba(5,5,5,0.55)_100%)]"
      />

      {/* Copy */}
      <div
        data-hero-content
        className="relative mx-auto grid w-full max-w-[1600px] gap-10 px-6 pb-20 pt-32 sm:px-10 sm:pb-24 lg:grid-cols-12 lg:items-end lg:px-14 lg:pb-16"
      >
        <div className="lg:col-span-12">
          <p
            data-hero-fade
            className="eyebrow mb-7 flex items-center gap-4 text-champagne"
          >
            <span aria-hidden className="h-px w-10 bg-champagne" />
            TONI&amp;GUY Salon · Infocity, Patia
          </p>

          <h1
            id="hero-heading"
            aria-label="Beauty is an Expression."
            className="display text-[clamp(3.2rem,9.4vw,9.5rem)]"
          >
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-hero-line className="block">
                Beauty is an{" "}
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.12em]">
              <span
                data-hero-line
                className="serif-italic block text-[1.08em] leading-[0.95] text-champagne"
              >
                Expression.
              </span>
            </span>
          </h1>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:pb-3">
          <p
            data-hero-fade
            className="max-w-md text-[0.95rem] leading-relaxed text-paper/80 sm:text-base"
          >
            Visit TONI&amp;GUY, a hair salon in Infocity, Patia, Bhubaneswar for
            professional haircuts, styling, colour and treatments.
          </p>
          <div data-hero-fade className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/services" variant="light">
              Explore Our Services
            </Button>
            <Button href="/spa" variant="outline-light" arrow={false}>
              Discover Chakra Spa
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        data-hero-fade
        aria-hidden
        className="absolute right-14 top-1/2 hidden -translate-y-1/2 flex-col items-center gap-3 lg:flex"
      >
        <span className="eyebrow text-[0.6rem] text-paper/60">Scroll</span>
        <span className="relative block h-12 w-px overflow-hidden bg-paper/20">
          <span className="scroll-line absolute inset-0 bg-champagne" />
        </span>
      </div>
    </section>
  );
}
