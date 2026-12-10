import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { images } from "@/lib/images";
import { services, type Service } from "@/lib/salon";
import SectionHeading from "@/components/ui/SectionHeading";
import ImageFrame from "@/components/ui/ImageFrame";

/** Grid placement per card — an asymmetric 12-col rhythm: 7/5 · 4/4/4 · 5/7. */
const layout = [
  { span: "lg:col-span-7", aspect: "aspect-[4/5] lg:aspect-[16/11]" },
  { span: "lg:col-span-5", aspect: "aspect-[4/5] lg:aspect-[4/5]" },
  { span: "lg:col-span-4", aspect: "aspect-[4/5]" },
  { span: "lg:col-span-4", aspect: "aspect-[4/5]" },
  { span: "lg:col-span-4", aspect: "aspect-[4/5]" },
  { span: "lg:col-span-5", aspect: "aspect-[4/5]" },
  { span: "lg:col-span-7", aspect: "aspect-[4/5] lg:aspect-[16/11]" },
];

function ServiceCard({
  service,
  index,
  span,
  aspect,
}: {
  service: Service;
  index: number;
  span: string;
  aspect: string;
}) {
  const image = images[service.image];
  return (
    <li className={span}>
      <Link
        href={`/services#${service.slug}`}
        className="group relative block"
        aria-label={`Explore ${service.title}`}
      >
        <ImageFrame
          image={image}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className={`${aspect} w-full`}
        >
          <div
            aria-hidden
            className="absolute inset-0 bg-[linear-gradient(to_top,rgba(5,5,5,0.85)_0%,rgba(5,5,5,0.15)_55%,rgba(5,5,5,0.1)_100%)] transition-opacity duration-700 group-hover:opacity-90"
          />
          <span className="eyebrow absolute left-6 top-6 text-[0.65rem] text-paper/80">
            {String(index + 1).padStart(2, "0")}
          </span>

          <div className="absolute inset-x-0 bottom-0 p-6 text-paper sm:p-8">
            <h3 className="display text-[clamp(1.6rem,2.8vw,2.6rem)] leading-[0.95]">
              {service.title}
            </h3>
            <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-700 ease-[var(--ease-lux)] group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] max-lg:grid-rows-[1fr]">
              <p className="overflow-hidden text-sm leading-relaxed text-paper/80">
                <span className="mt-3 block max-w-sm">{service.description}</span>
                {service.price && (
                  <span className="eyebrow mt-3 block text-champagne">
                    {service.price}
                  </span>
                )}
              </p>
            </div>
            <span className="mt-5 flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.24em]">
              <span className="relative">
                Explore
                <span
                  aria-hidden
                  className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-50 bg-champagne transition-transform duration-500 ease-[var(--ease-lux)] group-hover:scale-x-100"
                />
              </span>
              <ArrowUpRight
                aria-hidden
                className="size-4 text-champagne transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-1"
                strokeWidth={1.75}
              />
            </span>
          </div>
        </ImageFrame>
      </Link>
    </li>
  );
}

export default function ServicesPreview() {
  return (
    <section
      aria-labelledby="services-heading"
      className="relative bg-paper py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <div className="mb-16 grid gap-8 lg:mb-24 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <SectionHeading eyebrow="What We Do">
              <span id="services-heading">Our services</span>
            </SectionHeading>
          </div>
          <p
            data-reveal
            className="max-w-sm text-[1rem] leading-[1.8] text-ink/70 lg:col-span-4 lg:justify-self-end"
          >
            From precision cuts to colour, care and occasion styling, every
            service is tailored to you.
          </p>
        </div>

        <ul className="grid gap-x-6 gap-y-8 lg:grid-cols-12 lg:gap-y-10">
          {services.map((service, i) => (
            <ServiceCard
              key={service.slug}
              service={service}
              index={i}
              span={layout[i % layout.length].span}
              aspect={layout[i % layout.length].aspect}
            />
          ))}
        </ul>
      </div>
    </section>
  );
}
