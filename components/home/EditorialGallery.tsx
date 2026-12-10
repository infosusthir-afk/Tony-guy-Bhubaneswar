import { images } from "@/lib/images";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageFrame from "@/components/ui/ImageFrame";

const [g1, g2, g3, g4, g5] = images.gallery;

export default function EditorialGallery() {
  return (
    <section
      aria-labelledby="gallery-heading"
      className="relative overflow-hidden bg-ivory py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <div className="mb-16 flex flex-col gap-8 lg:mb-28 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading eyebrow="Editorial" size="text-[clamp(2.6rem,7.4vw,7rem)]">
            <span id="gallery-heading">
              The art of
              <span className="serif-italic block text-[1.06em] leading-[1] text-champagne">
                transformation.
              </span>
            </span>
          </SectionHeading>
          <p
            data-reveal
            className="max-w-xs text-sm leading-relaxed text-ink/65 lg:pb-3"
          >
            Cut, colour and finish — styling that moves with you.
          </p>
        </div>

        {/* Asymmetrical 12-col editorial grid */}
        <div className="grid grid-cols-12 gap-x-4 gap-y-6 sm:gap-x-6 sm:gap-y-10 lg:gap-x-8">
          <figure className="group col-span-12 sm:col-span-7 lg:col-span-6">
            <ImageFrame
              image={g1}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="aspect-[4/5] w-full"
              parallax={0.05}
            />
          </figure>

          <figure className="group col-span-6 sm:col-span-5 lg:col-span-3 lg:mt-40">
            <ImageFrame
              image={g2}
              sizes="(min-width: 1024px) 24vw, 50vw"
              className="aspect-[3/4] w-full"
            />
            <figcaption className="eyebrow mt-4 text-[0.62rem] text-ink/55">
              01 — Styling
            </figcaption>
          </figure>

          <figure className="group col-span-6 sm:col-span-5 lg:col-span-3 lg:mt-16">
            <ImageFrame
              image={g3}
              sizes="(min-width: 1024px) 24vw, 50vw"
              className="aspect-[3/5] w-full"
            />
            <figcaption className="eyebrow mt-4 text-[0.62rem] text-ink/55">
              02 — Precision
            </figcaption>
          </figure>

          <figure className="group col-span-12 sm:col-span-7 lg:col-span-5 lg:-mt-12">
            <ImageFrame
              image={g4}
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[1/1] w-full sm:aspect-[5/4]"
            />
            <figcaption className="eyebrow mt-4 text-[0.62rem] text-ink/55">
              03 — Consultation
            </figcaption>
          </figure>

          <figure className="group col-span-12 sm:col-span-12 lg:col-span-7 lg:mt-24">
            <ImageFrame
              image={g5}
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="aspect-[16/10] w-full lg:aspect-[16/9]"
              parallax={0.05}
            />
            <figcaption className="eyebrow mt-4 text-[0.62rem] text-ink/55">
              04 — The Space
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
