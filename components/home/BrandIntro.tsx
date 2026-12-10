import { images } from "@/lib/images";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageFrame from "@/components/ui/ImageFrame";
import Button from "@/components/ui/Button";

const pillars = [
  "Personalised styling",
  "Creativity",
  "Professional hairdressing",
  "Attention to detail",
];

export default function BrandIntro() {
  return (
    <section
      aria-labelledby="intro-heading"
      className="relative bg-ivory py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto grid max-w-[1600px] gap-16 px-6 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-14">
        <div className="flex flex-col justify-between lg:col-span-6 lg:pr-10">
          <div>
            <SectionHeading
              eyebrow="The TONI&GUY Experience"
              size="text-[clamp(2.4rem,6vw,5.6rem)]"
            >
              <span id="intro-heading">
                More than a salon.
                <span className="serif-italic mt-1 block text-[1.06em] leading-[1] text-champagne">
                  An expression of you.
                </span>
              </span>
            </SectionHeading>
          </div>

          <div className="mt-14 max-w-xl lg:mt-24">
            <div data-reveal className="space-y-6 text-[1.02rem] leading-[1.85] text-ink/75">
              <p>
                Great hair begins with listening. Every appointment starts with a
                conversation about you — your style, your lifestyle and the way
                you want to feel — so the result is personal, never generic.
              </p>
              <p>
                Our approach brings together creativity, professional
                hairdressing and a close attention to detail, from the first
                consultation to the final finish.
              </p>
            </div>

            <ul
              data-stagger
              className="mt-12 grid grid-cols-2 gap-x-8 gap-y-5 border-t border-ink/15 pt-8"
            >
              {pillars.map((p, i) => (
                <li key={p} className="flex items-baseline gap-3 text-sm font-medium">
                  <span className="eyebrow text-[0.62rem] text-champagne">0{i + 1}</span>
                  {p}
                </li>
              ))}
            </ul>

            <div data-reveal className="mt-12">
              <Button href="/about" variant="outline-dark">
                Discover Our Story
              </Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <ImageFrame
            image={images.intro}
            sizes="(min-width: 1024px) 48vw, 100vw"
            className="aspect-[4/5] w-full lg:aspect-[5/6]"
            parallax={0.06}
            hoverZoom={false}
          />
          <p
            data-reveal
            className="mt-4 text-right text-[0.7rem] uppercase tracking-[0.25em] text-ink/50"
          >
            Cut · Colour · Finish
          </p>
        </div>
      </div>
    </section>
  );
}
