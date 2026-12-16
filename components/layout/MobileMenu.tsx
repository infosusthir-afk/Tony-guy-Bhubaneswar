"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { Phone, MapPin } from "lucide-react";
import { gsap, useGSAP, EASE } from "@/lib/animations";
import { headerNavigation, salon, booking } from "@/lib/salon";
import Button from "@/components/ui/Button";

type Props = {
  open: boolean;
  onClose: () => void;
  pathname: string;
};

/**
 * Full-screen menu. Stays mounted (hidden + inert) so the GSAP timeline can
 * play forwards/backwards; focus moves in on open and Escape closes.
 */
export default function MobileMenu({ open, onClose, pathname }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(root.current ?? undefined);
      mm.add(
        {
          motion: "(prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const reduce = ctx.conditions?.reduce;
          const t = gsap.timeline({ paused: true });
          gsap.set(root.current, { autoAlpha: 0 });

          if (reduce) {
            t.to(root.current, { autoAlpha: 1, duration: 0.2 });
          } else {
            t.set(root.current, { autoAlpha: 1 })
              .fromTo(
                root.current,
                { clipPath: "inset(0% 0% 100% 0%)" },
                { clipPath: "inset(0% 0% 0% 0%)", duration: 0.8, ease: EASE.inOut }
              )
              .fromTo(
                "[data-menu-item]",
                { yPercent: 110 },
                { yPercent: 0, duration: 0.9, ease: EASE.out, stagger: 0.06 },
                0.25
              )
              .fromTo(
                "[data-menu-fade]",
                { autoAlpha: 0, y: 16 },
                { autoAlpha: 1, y: 0, duration: 0.7, ease: EASE.out, stagger: 0.08 },
                0.6
              );
          }
          tl.current = t;
        }
      );
      return () => {
        mm.revert();
        tl.current = null;
      };
    },
    { scope: root }
  );

  useEffect(() => {
    const t = tl.current;
    if (!t) return;
    if (open) {
      t.timeScale(1).play();
      document.body.style.overflow = "hidden";
      const id = window.setTimeout(() => firstLink.current?.focus(), 450);
      return () => window.clearTimeout(id);
    }
    t.timeScale(1.6).reverse();
    document.body.style.overflow = "";
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => () => {
    document.body.style.overflow = "";
  }, []);

  return (
    <div
      ref={root}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      inert={!open}
      className="invisible fixed inset-0 z-40 flex flex-col bg-ink text-paper lg:hidden"
    >
      <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col justify-between px-6 pb-8 pt-28 sm:px-10">
        <nav aria-label="Mobile">
          <ul className="space-y-1">
            {headerNavigation.map((item, i) => {
              const active = pathname === item.href;
              return (
                <li key={item.href} className="overflow-hidden">
                  <Link
                    ref={i === 0 ? firstLink : undefined}
                    href={item.href}
                    onClick={onClose}
                    aria-current={active ? "page" : undefined}
                    data-menu-item
                    className="display flex items-baseline gap-4 py-1 text-[clamp(2.4rem,11vw,4.5rem)] transition-colors duration-300 hover:text-champagne"
                  >
                    <span className="eyebrow w-7 text-champagne">0{i + 1}</span>
                    <span className={active ? "text-champagne" : ""}>{item.label}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="space-y-6">
          <div data-menu-fade className="space-y-3 text-sm text-paper/70">
            <a
              href={salon.phone.href}
              className="flex items-center gap-3 transition-colors hover:text-champagne"
            >
              <Phone className="size-4 text-champagne" strokeWidth={1.5} aria-hidden />
              {salon.phone.display}
            </a>
            <a
              href={salon.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 transition-colors hover:text-champagne"
            >
              <MapPin className="mt-0.5 size-4 shrink-0 text-champagne" strokeWidth={1.5} aria-hidden />
              <span>Infocity, Patia, Bhubaneswar</span>
            </a>
          </div>
          <div data-menu-fade>
            <Button
              href={booking.href}
              variant="light"
              className="w-full"
              onClick={onClose}
            >
              {booking.label}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
