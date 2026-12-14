import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import ImageFrame from "@/components/ui/ImageFrame";
import ScrollAnimations from "@/components/ui/ScrollAnimations";
import { images } from "@/lib/images";
import type { SiteImage } from "@/lib/images";
import { booking, salon } from "@/lib/salon";
import { toniRateCard } from "@/lib/rateCards";

const sectionPresentation: Record<
  string,
  { id: string; aliases: string[]; eyebrow: string; image: SiteImage }
> = {
  "Haircut & Styling": {
    id: "haircuts-styling",
    aliases: ["mens-grooming"],
    eyebrow: "Precision & shape",
    image: images.serviceCut,
  },
  "Wash & Blow Dry": {
    id: "hair-spa",
    aliases: [],
    eyebrow: "The perfect finish",
    image: images.serviceSpa,
  },
  "Colour Services": {
    id: "hair-colour",
    aliases: [],
    eyebrow: "Tone & dimension",
    image: images.serviceColour,
  },
  "Hair Treatment": {
    id: "hair-treatments",
    aliases: ["hair-smoothening"],
    eyebrow: "Care & condition",
    image: images.serviceTreatment,
  },
  "Makeup & Bridal": {
    id: "bridal-occasion-styling",
    aliases: [],
    eyebrow: "For every occasion",
    image: images.serviceBridal,
  },
} as const;

export const metadata: Metadata = {
  title: "TONI&GUY Services & Rate Card",
  description:
    "Explore TONI&GUY Bhubaneswar haircuts, colour, treatments, makeup and grooming services.",
  alternates: { canonical: "/services" },
  openGraph: {
    title: "TONI&GUY Services & Rate Card | Bhubaneswar",
    description:
      "Discover professional haircuts, colour, treatments and occasion styling at TONI&GUY Bhubaneswar.",
    url: "/services",
    images: [
      {
        url: images.salonSpace.src,
        width: 1800,
        height: 1200,
        alt: images.salonSpace.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TONI&GUY Services | Bhubaneswar",
    description:
      "Explore professional hair services and the TONI&GUY Bhubaneswar rate card.",
    images: [images.salonSpace.src],
  },
};

export default function ServicesPage() {
  return (
    <ScrollAnimations>
      <section
        aria-labelledby="services-title"
        className="relative isolate flex min-h-[min(710px,90svh)] items-end overflow-hidden bg-ink text-paper"
      >
        <Image
          src={images.salonSpace.src}
          alt=""
          fill
          priority
          quality={85}
          sizes="100vw"
          className="-z-20 object-cover"
          style={{ objectPosition: images.salonSpace.position }}
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(5,5,5,0.94)_0%,rgba(5,5,5,0.74)_48%,rgba(5,5,5,0.24)_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(5,5,5,0.76)_0%,transparent_70%)]"
        />
        <div className="mx-auto w-full max-w-[1600px] px-6 pb-16 pt-36 sm:px-10 sm:pb-20 lg:px-14 lg:pb-24">
          <div className="max-w-5xl">
            <p data-reveal className="eyebrow mb-7 flex items-center gap-3 text-champagne">
              <span aria-hidden className="h-px w-9 bg-champagne" />
              TONI&amp;GUY · Bhubaneswar
            </p>
            <h1
              id="services-title"
              data-reveal
              aria-label="The art of the perfect cut."
              className="display text-[clamp(3.2rem,9vw,8.5rem)]"
            >
              The art of{" "}
              <span className="serif-italic mt-1 block text-[1.08em] leading-[0.95] text-champagne">
                the perfect cut.
              </span>
            </h1>
          </div>
          <div className="mt-10 flex flex-col gap-7 border-t border-paper/25 pt-7 sm:flex-row sm:items-end sm:justify-between">
            <p data-reveal className="max-w-xl text-sm leading-[1.85] text-paper/75 sm:text-base">
              Explore precision haircuts, colour, restorative treatments and
              occasion styling. Every service begins with a personal
              consultation.
            </p>
            <div data-reveal className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href={booking.href} variant="light" arrow={false}>
                Book an Appointment
              </Button>
              <a
                href="#service-menu"
                className="group inline-flex min-h-11 items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-paper/80 transition-colors hover:text-champagne"
              >
                View the menu
                <ArrowDown
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-y-1"
                  strokeWidth={1.5}
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="service-menu" className="bg-[#f4f1eb]">
        <div className="mx-auto max-w-[1600px] px-6 pb-10 pt-20 sm:px-10 sm:pb-14 sm:pt-28 lg:px-14 lg:pt-32">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.62fr)] lg:items-end lg:gap-16">
            <div>
              <p className="eyebrow mb-5 text-champagne">The TONI&amp;GUY menu</p>
              <h2 className="display max-w-3xl text-[clamp(2.6rem,6.5vw,6rem)]">
                Your look.{" "}
                <span className="serif-italic ml-3 font-normal normal-case text-champagne">
                  Your signature.
                </span>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-[1.85] text-ink/65 lg:justify-self-end">
              A curated menu of professional hairdressing and beauty services.
              Pricing can vary with hair length, density and consultation.
            </p>
          </div>
        </div>

        <nav
          aria-label="TONI&GUY service categories"
          className="sticky top-20 z-30 border-y border-ink/10 bg-[#f4f1eb]/95 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-[1600px] gap-2 overflow-x-auto px-6 py-3 [scrollbar-width:none] sm:px-10 lg:px-14 [&::-webkit-scrollbar]:hidden">
            {toniRateCard.map((section) => (
              <a
                key={section.title}
                href={`#${sectionPresentation[section.title].id}`}
                className="min-h-11 shrink-0 px-4 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.13em] text-ink/65 transition-colors hover:bg-white hover:text-ink focus-visible:bg-white sm:text-xs"
              >
                {section.title}
              </a>
            ))}
          </div>
        </nav>

        <div className="mx-auto max-w-[1600px] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div className="grid gap-6 xl:grid-cols-2 xl:gap-8">
            {toniRateCard.map((section, index) => {
              const presentation = sectionPresentation[section.title];
              return (
                <article
                  key={section.title}
                  id={presentation.id}
                  data-reveal
                  className="group relative scroll-mt-36 overflow-hidden border border-ink/10 bg-[#fbfaf7] shadow-[0_16px_50px_-40px_rgba(5,5,5,0.45)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-38px_rgba(5,5,5,0.42)]"
                >
                  {presentation.aliases.map((id) => (
                    <span key={id} id={id} className="absolute -top-20" aria-hidden />
                  ))}
                  <ImageFrame
                    image={presentation.image}
                    sizes="(min-width: 1280px) 48vw, 100vw"
                    className="aspect-[16/7] w-full sm:aspect-[2.4/1]"
                    parallax={0.025}
                  >
                    <div
                      aria-hidden
                      className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,5,5,0.78)_0%,rgba(5,5,5,0.05)_75%)]"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-5 p-5 text-paper sm:p-7">
                      <div>
                        <p className="eyebrow mb-2 text-[0.6rem] text-champagne">
                          {presentation.eyebrow}
                        </p>
                        <h3 className="display text-[clamp(1.6rem,3vw,2.7rem)] leading-[0.98]">
                          {section.title}
                        </h3>
                      </div>
                      <span className="eyebrow shrink-0 text-[0.62rem] text-paper/70">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                  </ImageFrame>

                  <ul className="divide-y divide-ink/8 px-5 py-2 sm:px-7">
                    {section.items.map((item) => (
                      <li
                        key={`${section.title}-${item.name}-${item.price}`}
                        className="group/row grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-3.5 transition-colors sm:py-4"
                      >
                        <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-[0.88rem] leading-snug text-ink/75 transition-colors group-hover/row:text-ink sm:text-[0.95rem]">
                          <span>{item.name}</span>
                          {item.note && (
                            <span className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-ink/45">
                              {item.note}
                            </span>
                          )}
                        </span>
                        <span className="whitespace-nowrap rounded-full bg-[#f1ece3] px-3 py-1 text-right text-xs font-semibold tabular-nums text-ink sm:text-sm">
                          {item.price}
                        </span>
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>

          <p className="mt-10 border-t border-ink/15 pt-5 text-xs leading-relaxed text-ink/50">
            Prices are subject to hair length, density and technical
            requirements. Government taxes, if applicable, are added at billing.
          </p>
        </div>
      </section>

      <section className="bg-[#17150f] text-paper">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-8 px-6 py-16 sm:px-10 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:py-24">
          <div className="max-w-3xl">
            <p className="eyebrow mb-5 text-champagne">Ready for your next look?</p>
            <h2 className="font-serif text-[clamp(2.7rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.035em]">
              Let&apos;s make it{" "}
              <span className="serif-italic ml-3 text-champagne">yours.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-paper/65">
              Visit TONI&amp;GUY at Infocity, Patia, Bhubaneswar.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button href={booking.href} variant="light" arrow={false}>
              {booking.label}
            </Button>
            <a
              href={salon.phone.href}
              className="group inline-flex min-h-12 items-center gap-2 px-2 text-sm text-paper/75 transition-colors hover:text-paper"
            >
              {salon.phone.display}
              <ArrowRight
                aria-hidden
                className="size-4 transition-transform group-hover:translate-x-1"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>
      </section>
    </ScrollAnimations>
  );
}
