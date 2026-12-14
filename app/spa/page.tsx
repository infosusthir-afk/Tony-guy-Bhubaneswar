import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, ArrowRight, Sparkles } from "lucide-react";
import Button from "@/components/ui/Button";
import ImageFrame from "@/components/ui/ImageFrame";
import ScrollAnimations from "@/components/ui/ScrollAnimations";
import { images } from "@/lib/images";
import type { SiteImage } from "@/lib/images";
import { booking, salon } from "@/lib/salon";
import { chakraRateCard } from "@/lib/rateCards";

const categoryId = (index: number) => `spa-category-${index + 1}`;

const categoryImages: Record<string, SiteImage> = {
  Reflexology: images.spaMassage,
  "Scrubs & Spa": images.spaRitual,
  "Therapies & Massage": images.spaMassage,
  "Facials & Skin": images.spaFacial,
  Skeyndor: images.spaFacial,
  "Manicure & Pedicure": images.spaNails,
  Waxing: images.spaRitual,
};

export const metadata: Metadata = {
  title: "Chakra Urban Spa | Spa & Massage in Bhubaneswar",
  description:
    "Discover Chakra Urban Spa in Bhubaneswar. Explore reflexology, massage therapies, facials, body scrubs, nail care and waxing with prices.",
  alternates: { canonical: "/spa" },
  keywords: [
    "Chakra Urban Spa Bhubaneswar",
    "Spa in Bhubaneswar",
    "Massage in Bhubaneswar",
    "Facial and spa treatments Bhubaneswar",
  ],
  openGraph: {
    title: "Chakra Urban Spa | Spa & Massage in Bhubaneswar",
    description:
      "Explore spa rituals, massage therapies, facials and wellness services at Chakra Urban Spa.",
    url: "/spa",
    images: [
      {
        url: images.chakraSpa.src,
        width: 1800,
        height: 1200,
        alt: images.chakraSpa.alt,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Chakra Urban Spa | Bhubaneswar",
    description:
      "Explore massage, facial, body and nail rituals at Chakra Urban Spa.",
    images: [images.chakraSpa.src],
  },
};

export default function SpaPage() {
  return (
    <ScrollAnimations>
      <section
        aria-labelledby="chakra-title"
        className="relative isolate flex min-h-[min(760px,100svh)] items-end overflow-hidden bg-[#17150f] text-paper"
      >
        <Image
          src={images.chakraSpa.src}
          alt={images.chakraSpa.alt}
          fill
          priority
          quality={85}
          sizes="100vw"
          className="-z-20 object-cover"
          style={{ objectPosition: images.chakraSpa.position }}
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgba(13,13,11,0.86)_0%,rgba(13,13,11,0.48)_58%,rgba(13,13,11,0.08)_100%)]"
        />
        <div
          aria-hidden
          className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(10,10,9,0.68)_0%,transparent_65%)]"
        />

        <div className="mx-auto grid w-full max-w-[1600px] grid-cols-1 items-end gap-12 px-6 pb-14 pt-36 sm:px-10 sm:pb-20 lg:grid-cols-[minmax(0,1fr)_19rem] lg:gap-16 lg:px-14 lg:pb-24">
          <div className="max-w-4xl">
            <p data-reveal className="eyebrow mb-7 flex items-center gap-3 text-[#dfc998]">
              <span aria-hidden className="h-px w-9 bg-[#dfc998]" />
              Chakra Urban Spa · Bhubaneswar
            </p>
            <h1
              id="chakra-title"
              data-reveal
              aria-label="A slower kind of care."
              className="max-w-4xl font-serif text-[clamp(3.7rem,10vw,8.5rem)] leading-[0.86] tracking-[-0.045em]"
            >
              <span className="block">A slower{" "}</span>
              <span className="serif-italic ml-8 block text-[#e4d3ad] sm:ml-16">
                kind of care.
              </span>
            </h1>
            <p data-reveal className="mt-8 max-w-xl text-[0.98rem] leading-[1.8] text-paper/78 sm:text-base">
              Step away from the pace of the day. Discover thoughtful massage,
              skin and body rituals at Chakra Urban Spa in Bhubaneswar.
            </p>
            <div data-reveal className="mt-8 flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <Button href={booking.href} variant="light" arrow={false}>
                Reserve Your Visit
              </Button>
              <a
                href="#spa-menu"
                className="group inline-flex min-h-11 items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-paper/85 transition-colors hover:text-[#e4d3ad]"
              >
                Explore the menu
                <ArrowDown
                  aria-hidden
                  className="size-4 transition-transform group-hover:translate-y-1"
                  strokeWidth={1.5}
                />
              </a>
            </div>
          </div>

          <aside className="hidden border-l border-paper/35 py-2 pl-6 lg:block">
            <Sparkles
              aria-hidden
              className="mb-5 size-5 text-[#dfc998]"
              strokeWidth={1.4}
            />
            <p className="font-serif text-3xl leading-tight text-paper">
              A moment that&apos;s yours.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-paper/65">
              Choose a treatment, take a breath, and let the day wait.
            </p>
          </aside>
        </div>
      </section>

      <section
        aria-labelledby="spa-gallery-title"
        className="overflow-hidden bg-[#17150f] pb-20 text-paper sm:pb-28"
      >
        <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
          <div className="mb-9 flex flex-col gap-5 border-t border-paper/15 pt-7 sm:flex-row sm:items-end sm:justify-between">
            <div data-reveal>
              <p className="eyebrow mb-3 text-[#dfc998]">The spa experience</p>
              <h2
                id="spa-gallery-title"
                className="font-serif text-[clamp(2rem,4.2vw,3.8rem)] leading-none"
              >
                A pause for the senses.
              </h2>
            </div>
            <p data-reveal className="max-w-sm text-sm leading-relaxed text-paper/60">
              Thoughtful rituals for skin, body and the moments in between.
            </p>
          </div>

          <div className="grid grid-cols-12 items-start gap-3 sm:gap-5 lg:gap-7">
            {images.spaGallery.map((image, index) => {
              const captions = ["Massage rituals", "Facial care", "Nail care"];
              const layouts = [
                "col-span-12 sm:col-span-7 lg:col-span-6",
                "col-span-6 sm:col-span-5 lg:col-span-3 lg:mt-16",
                "col-span-6 sm:col-span-5 lg:col-span-3 lg:mt-32",
              ];
              return (
                <figure key={image.src} data-reveal className={layouts[index]}>
                  <ImageFrame
                    image={image}
                    sizes="(min-width: 1024px) 48vw, 100vw"
                    className={`w-full ${index === 0 ? "aspect-[5/4] sm:aspect-[4/3]" : "aspect-[4/5]"}`}
                    parallax={index === 0 ? 0.035 : 0}
                  />
                  <figcaption className="eyebrow mt-3 text-[0.62rem] text-paper/55">
                    0{index + 1} — {captions[index]}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>
      </section>

      <section id="spa-menu" className="bg-[#f3efe8]">
        <div className="mx-auto max-w-[1600px] px-6 pb-10 pt-20 sm:px-10 sm:pb-14 sm:pt-28 lg:px-14 lg:pt-32">
          <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(18rem,0.62fr)] lg:items-end lg:gap-16">
            <div>
              <p className="eyebrow mb-5 text-[#8a7048]">The Chakra menu</p>
              <h2 className="display max-w-3xl text-[clamp(2.6rem,6.5vw,6rem)] text-[#332f27]">
                Find your{" "}
                <span className="serif-italic ml-3 font-normal normal-case text-[#8a7048]">
                  ritual.
                </span>
              </h2>
            </div>
            <p className="max-w-xl text-sm leading-[1.85] text-ink/65 lg:justify-self-end">
              From a focused foot massage to a restorative facial, explore the
              Chakra Urban Spa service menu and choose the care that feels right
              for you.
            </p>
          </div>
        </div>

        <nav
          aria-label="Chakra Spa menu categories"
          className="sticky top-20 z-30 border-y border-[#8a7048]/15 bg-[#f3efe8]/95 backdrop-blur-md"
        >
          <div className="mx-auto flex max-w-[1600px] gap-2 overflow-x-auto px-6 py-3 [scrollbar-width:none] sm:px-10 lg:px-14 [&::-webkit-scrollbar]:hidden">
            {chakraRateCard.map((section, index) => (
              <a
                key={section.title}
                href={`#${categoryId(index)}`}
                className="min-h-11 shrink-0 px-4 py-3 text-[0.65rem] font-semibold uppercase tracking-[0.13em] text-ink/65 transition-colors hover:bg-[#e8dfd1] hover:text-ink focus-visible:bg-[#e8dfd1] sm:text-xs"
              >
                {section.title}
              </a>
            ))}
          </div>
        </nav>

        <div className="mx-auto max-w-[1600px] px-6 py-12 sm:px-10 sm:py-16 lg:px-14 lg:py-20">
          <div className="grid gap-5 md:grid-cols-2 md:gap-6 xl:gap-8">
            {chakraRateCard.map((section, index) => (
              <article
                key={section.title}
                id={categoryId(index)}
                data-reveal
                className="group relative scroll-mt-36 overflow-hidden border border-[#8a7048]/20 bg-[#fbf9f5] shadow-[0_16px_50px_-40px_rgba(47,39,26,0.45)] transition-[transform,box-shadow] duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_-38px_rgba(47,39,26,0.4)]"
              >
                <ImageFrame
                  image={categoryImages[section.title]}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="aspect-[16/7] w-full sm:aspect-[2.4/1]"
                  parallax={0.02}
                >
                  <div
                    aria-hidden
                    className="absolute inset-0 bg-[linear-gradient(0deg,rgba(20,18,14,0.8)_0%,rgba(20,18,14,0.04)_80%)]"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white sm:p-7">
                    <div>
                      <p className="eyebrow mb-2 text-[0.6rem] text-[#dfc998]">
                        Ritual {String(index + 1).padStart(2, "0")}
                      </p>
                      <h3 className="display text-[clamp(1.55rem,2.8vw,2.5rem)] leading-none">
                        {section.title}
                      </h3>
                    </div>
                    <Sparkles
                      aria-hidden
                      className="mb-1 size-5 shrink-0 text-[#dfc998]"
                      strokeWidth={1.4}
                    />
                  </div>
                </ImageFrame>

                <ul className="divide-y divide-[#8a7048]/12 px-5 py-2 sm:px-7">
                  {section.items.map((item) => (
                    <li
                      key={`${section.title}-${item.name}-${item.price}-${item.note ?? ""}`}
                      className="group/row grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-1 py-3.5 transition-colors hover:bg-[#f3efe8] sm:py-4"
                    >
                      <span className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-[0.88rem] leading-snug text-ink/80 sm:text-[0.95rem]">
                        <span>{item.name}</span>
                        {item.note && (
                          <span className="text-[0.68rem] font-medium uppercase tracking-[0.08em] text-[#927952]">
                            {item.note}
                          </span>
                        )}
                      </span>
                      <span className="whitespace-nowrap rounded-full bg-[#f1ece3] px-3 py-1 text-right text-xs font-semibold tabular-nums text-[#302b22] sm:text-sm">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-8 flex items-start gap-3 border-t border-[#8a7048]/20 pt-5 text-xs leading-relaxed text-ink/55">
            <Sparkles
              aria-hidden
              className="mt-0.5 size-4 shrink-0 text-[#9b8155]"
              strokeWidth={1.5}
            />
            <p>
              Government taxes are applicable. Certain therapies may require
              advance consultation or may not be recommended for specific
              health conditions.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#25221b] text-paper">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-8 px-6 py-16 sm:px-10 sm:py-20 lg:flex-row lg:items-end lg:justify-between lg:px-14 lg:py-24">
          <div className="max-w-3xl">
            <p className="eyebrow mb-5 text-[#dfc998]">Your time, well spent</p>
            <h2 className="font-serif text-[clamp(2.7rem,6vw,5.5rem)] leading-[0.95] tracking-[-0.035em]">
              Make space for{" "}
              <span className="serif-italic ml-3 text-[#e4d3ad]">yourself.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-paper/65">
              Speak with our team about a Chakra Spa visit at TONI&amp;GUY
              Bhubaneswar.
            </p>
          </div>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button href={booking.href} variant="light" arrow={false}>
              Call to Book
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
