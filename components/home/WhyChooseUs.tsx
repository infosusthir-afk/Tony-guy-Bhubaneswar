import { MessagesSquare, Scissors, Sparkles, Gem } from "lucide-react";
import { features } from "@/lib/salon";
import SectionHeading from "@/components/ui/SectionHeading";

const icons = {
  consult: MessagesSquare,
  expertise: Scissors,
  styling: Sparkles,
  experience: Gem,
} as const;

export default function WhyChooseUs() {
  return (
    <section
      aria-labelledby="why-heading"
      className="relative bg-paper py-28 sm:py-36 lg:py-44"
    >
      <div className="mx-auto grid max-w-[1600px] gap-16 px-6 sm:px-10 lg:grid-cols-12 lg:gap-10 lg:px-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading eyebrow="Why TONI&GUY" size="text-[clamp(2.4rem,5.6vw,5.2rem)]">
              <span id="why-heading">
                Considered
                <span className="serif-italic block text-[1.06em] leading-[1] text-champagne">
                  in every detail.
                </span>
              </span>
            </SectionHeading>
          </div>
        </div>

        <ol data-stagger className="lg:col-span-7">
          {features.map((f, i) => {
            const Icon = icons[f.icon];
            return (
              <li
                key={f.title}
                className="group grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t border-ink/15 py-10 last:border-b sm:grid-cols-[4rem_auto_1fr] sm:gap-x-8 lg:py-12"
              >
                <span className="eyebrow pt-2 text-champagne">0{i + 1}</span>
                <Icon
                  aria-hidden
                  className="mt-1 hidden size-6 text-ink/70 transition-colors duration-500 group-hover:text-champagne sm:block"
                  strokeWidth={1.25}
                />
                <div>
                  <h3 className="display text-[clamp(1.5rem,2.6vw,2.4rem)] leading-[1]">
                    {f.title}
                  </h3>
                  <p className="mt-4 max-w-md text-[0.98rem] leading-[1.8] text-ink/70">
                    {f.description}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
