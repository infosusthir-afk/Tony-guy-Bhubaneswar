import { Clock, MapPin, Phone } from "lucide-react";
import { images } from "@/lib/images";
import { booking, salon } from "@/lib/salon";
import Button from "@/components/ui/Button";
import EditorialImage from "@/components/ui/EditorialImage";

export default function AppointmentCTA() {
  return (
    <section
      aria-labelledby="cta-heading"
      className="relative isolate overflow-hidden bg-ink py-32 text-paper sm:py-44 lg:py-56"
    >
      {/* Atmosphere: dimmed salon photography + oversized outlined wordmark */}
      <div aria-hidden className="absolute inset-0 -z-20 opacity-30">
        <div data-parallax="0.06" className="absolute inset-x-0 -inset-y-[8%]">
          <EditorialImage
            image={images.cta}
            sizes="100vw"
            className="grayscale"
          />
        </div>
      </div>
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_100%,rgba(181,154,112,0.22),transparent_60%),linear-gradient(to_bottom,#050505_0%,rgba(5,5,5,0.55)_50%,#050505_100%)]"
      />
      <p
        aria-hidden
        className="display text-outline pointer-events-none absolute inset-x-0 bottom-[-0.12em] -z-10 select-none text-center text-[clamp(5rem,22vw,22rem)] leading-[0.8]"
      >
        TONI&amp;GUY
      </p>

      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <p data-reveal className="eyebrow mb-8 flex items-center gap-4 text-champagne">
          <span aria-hidden className="h-px w-10 bg-champagne" />
          Appointments
        </p>

        <h2
          id="cta-heading"
          data-reveal
          data-reveal-delay="0.1"
          className="display text-[clamp(3rem,10vw,9.5rem)]"
        >
          Your next look
          <span className="serif-italic block text-[1.08em] leading-[1] text-champagne">
            starts here.
          </span>
        </h2>

        <div className="mt-14 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:items-end">
          <div data-reveal className="lg:col-span-6">
            <p className="max-w-md text-lg leading-relaxed text-paper/75">
              Ready for a fresh perspective? Discover your style with
              TONI&amp;GUY Bhubaneswar.
            </p>
            <div className="mt-10">
              <Button href={booking.href} variant="light">
                {booking.label}
              </Button>
            </div>
          </div>

          <ul
            data-stagger
            className="space-y-4 text-sm text-paper/70 lg:col-span-5 lg:col-start-8"
          >
            <li className="flex items-center gap-4 border-t border-paper/15 pt-4">
              <Phone className="size-4 shrink-0 text-champagne" strokeWidth={1.5} aria-hidden />
              <a href={salon.phone.href} className="transition-colors hover:text-paper">
                {salon.phone.display}
              </a>
            </li>
            <li className="flex items-center gap-4 border-t border-paper/15 pt-4">
              <Clock className="size-4 shrink-0 text-champagne" strokeWidth={1.5} aria-hidden />
              {salon.hours.label}
            </li>
            <li className="flex items-start gap-4 border-t border-paper/15 pt-4">
              <MapPin className="mt-1 size-4 shrink-0 text-champagne" strokeWidth={1.5} aria-hidden />
              <a
                href={salon.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-paper"
              >
                Infocity, Patia, Bhubaneswar — get directions
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
