import Link from "next/link";
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react";
import { navigation, salon, services } from "@/lib/salon";
import Logo from "@/components/ui/Logo";

const colHeading = "eyebrow mb-6 text-champagne";
const linkClass =
  "group relative inline-block py-1 text-paper/70 transition-colors duration-300 hover:text-paper";

export default function Footer() {
  return (
    <footer id="visit" className="relative bg-ink text-paper" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        {salon.fullName} – footer
      </h2>

      <div className="mx-auto max-w-[1600px] px-6 pb-10 pt-20 sm:px-10 lg:px-14 lg:pt-28">
        <div className="grid gap-14 border-b border-paper/15 pb-16 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Logo tone="light" className="w-52" />
            <p className="mt-8 max-w-sm text-sm leading-relaxed text-paper/65">
              Professional hairdressing, personalised styling and contemporary
              beauty at Infocity, Bhubaneswar.
            </p>

            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2" aria-label="Social media">
              {salon.social.map((s) => (
                <li key={s.label}>
                  {s.href ? (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="eyebrow text-paper/80 transition-colors hover:text-champagne"
                    >
                      {s.label}
                    </a>
                  ) : (
                    <span
                      className="eyebrow cursor-default text-paper/30"
                      title="Link coming soon"
                    >
                      {s.label}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Navigate */}
          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-5">
            <h3 className={colHeading}>Navigate</h3>
            <ul className="space-y-1 text-sm">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Footer services" className="lg:col-span-3">
            <h3 className={colHeading}>Services</h3>
            <ul className="space-y-1 text-sm">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services#${s.slug}`} className={linkClass}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Visit */}
          <div className="lg:col-span-3">
            <h3 className={colHeading}>Visit Us</h3>
            <address className="space-y-5 text-sm not-italic text-paper/70">
              <p className="flex gap-3">
                <MapPin className="mt-1 size-4 shrink-0 text-champagne" strokeWidth={1.5} aria-hidden />
                <span>
                  {salon.address.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </span>
              </p>
              <p className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-champagne" strokeWidth={1.5} aria-hidden />
                <a href={salon.phone.href} className="transition-colors hover:text-paper">
                  {salon.phone.display}
                </a>
              </p>
              <p className="flex items-center gap-3">
                <Clock className="size-4 shrink-0 text-champagne" strokeWidth={1.5} aria-hidden />
                <span>{salon.hours.label}</span>
              </p>
            </address>

            <a
              href={salon.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group mt-8 inline-flex items-center gap-2 border-b border-champagne/60 pb-1 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-paper transition-colors hover:border-champagne hover:text-champagne"
            >
              Get Directions
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
              <span className="sr-only"> (opens Google Maps in a new tab)</span>
            </a>
          </div>
        </div>

        {/* Wordmark + legal */}
        <div className="flex flex-col gap-6 pt-8 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {salon.copyrightYear} {salon.fullName}. All rights reserved.
          </p>
          <a
            href={salon.url}
            className="tracking-[0.2em] uppercase transition-colors hover:text-paper"
          >
            {salon.domain}
          </a>
        </div>
      </div>
    </footer>
  );
}
