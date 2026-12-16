"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { ScrollTrigger, useGSAP } from "@/lib/animations";
import { headerNavigation, booking } from "@/lib/salon";
import Logo from "@/components/ui/Logo";
import Button from "@/components/ui/Button";
import MobileMenu from "./MobileMenu";

/**
 * Sticky header, shared by every page.
 * - On "/" it starts transparent over the hero (white type/logo) and turns solid
 *   ivory once the page scrolls.
 * - On every other route it is solid from the start, so inner pages need no setup.
 */
export default function Header() {
  const pathname = usePathname();
  const overHero = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  // The menu is "open" only for the path it was opened on, so navigating closes it.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const menuOpen = openOn === pathname;
  const menuButton = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  const closeMenu = useCallback(() => setOpenOn(null), []);

  // Header background transition, driven by ScrollTrigger (cleaned up by useGSAP).
  useGSAP(() => {
    // onUpdate (not onToggle/isActive): isActive turns false at the very bottom
    // of the page, which would make the header transparent again there.
    const st = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => setScrolled(self.scroll() > 60),
    });
    setScrolled(window.scrollY > 60);
    return () => st.kill();
  }, []);

  // Return focus to the toggle after the menu closes.
  useEffect(() => {
    if (wasOpen.current && !menuOpen) menuButton.current?.focus();
    wasOpen.current = menuOpen;
  }, [menuOpen]);

  const solid = scrolled || !overHero;
  const onDark = (overHero && !scrolled) || menuOpen;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div
          aria-hidden
          className={`absolute inset-0 border-b border-ink/10 bg-ivory/90 backdrop-blur-md transition-opacity duration-500 ${
            solid && !menuOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        <div
          className={`relative mx-auto flex h-20 max-w-[1600px] items-center justify-between px-6 transition-colors duration-500 sm:px-10 lg:px-14 ${
            onDark ? "text-paper" : "text-ink"
          }`}
        >
          {/* Logo: both tones stacked so the swap cross-fades */}
          <div className="relative w-[7.25rem] sm:w-36">
            <div className={`transition-opacity duration-500 ${onDark ? "opacity-0" : "opacity-100"}`}>
              <Logo tone="dark" className="w-full" priority />
            </div>
            <div
              className={`absolute inset-0 transition-opacity duration-500 ${onDark ? "opacity-100" : "opacity-0"}`}
              aria-hidden={!onDark}
            >
              <Logo tone="light" className="w-full" asLink={false} />
            </div>
          </div>

          {/* Desktop nav */}
          <nav
            aria-label="Primary"
            className="absolute left-1/2 hidden -translate-x-1/2 lg:block"
          >
            <ul className="flex items-center gap-10">
              {headerNavigation.map((item) => {
                const active = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className="group relative block py-2 text-[0.7rem] font-semibold uppercase tracking-[0.24em]"
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className={`absolute inset-x-0 bottom-0 h-px origin-left bg-current transition-transform duration-500 ease-[var(--ease-lux)] group-hover:scale-x-100 group-focus-visible:scale-x-100 ${
                          active ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <Button
                href={booking.href}
                variant={onDark ? "light" : "dark"}
                arrow={false}
                className="whitespace-nowrap !px-6 !py-3"
              >
                {booking.shortLabel}
              </Button>
            </div>

            <button
              ref={menuButton}
              type="button"
              onClick={() => setOpenOn(menuOpen ? null : pathname)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="relative -mr-2 flex size-11 items-center justify-center lg:hidden"
            >
              <span aria-hidden className="relative block h-3.5 w-7">
                <span
                  className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ease-[var(--ease-lux)] ${
                    menuOpen ? "top-1/2 rotate-45" : "top-0"
                  }`}
                />
                <span
                  className={`absolute bottom-0 left-0 h-px bg-current transition-all duration-500 ease-[var(--ease-lux)] ${
                    menuOpen ? "bottom-1/2 w-full -rotate-45" : "w-2/3"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={closeMenu} pathname={pathname} />
    </>
  );
}
