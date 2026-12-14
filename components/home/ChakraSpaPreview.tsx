import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { images } from "@/lib/images";
import ImageFrame from "@/components/ui/ImageFrame";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ChakraSpaPreview() {
  return (
    <section
      aria-labelledby="chakra-heading"
      className="relative overflow-hidden bg-[#0b0c12] py-28 text-paper sm:py-36 lg:py-44"
    >
      <div className="mx-auto grid max-w-[1600px] gap-12 px-6 sm:px-10 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-14">
        <div className="lg:col-span-7">
          <ImageFrame
            image={images.chakraSpa}
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="aspect-[4/5] w-full lg:aspect-[16/10]"
            parallax={0.04}
          />
        </div>

        <div className="lg:col-span-4 lg:col-start-9">
          <p data-reveal className="eyebrow mb-6 text-[#d8bd82]">
            By the same salon house
          </p>
          <div data-reveal>
            <SectionHeading
              eyebrow="Chakra Urban Spa"
              size="text-[clamp(2.8rem,6vw,5.8rem)]"
            >
              <span id="chakra-heading" className="text-paper">
                Restore
                <span className="serif-italic mt-1 block text-[1.06em] leading-[0.95] text-[#d8bd82]">
                  the calm.
                </span>
              </span>
            </SectionHeading>
          </div>
          <p
            data-reveal
            className="mt-8 max-w-md text-[0.98rem] leading-[1.85] text-paper/68"
          >
            A complete spa experience with reflexology, massage therapies,
            facials, scrubs, waxing and nail rituals. Explore the current
            Chakra menu and reserve a wellness appointment.
          </p>
          <Link
            data-reveal
            href="/spa"
            className="group mt-10 inline-flex items-center gap-4 border-b border-[#d8bd82]/60 pb-2 text-[0.72rem] font-semibold uppercase tracking-[0.24em] text-[#d8bd82]"
          >
            Explore Chakra Spa
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={1.75}
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
