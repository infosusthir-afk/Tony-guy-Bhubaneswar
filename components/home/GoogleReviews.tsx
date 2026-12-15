import { ArrowUpRight, Star } from "lucide-react";
import { getGoogleReviews, googleMapsUrl } from "@/lib/google-reviews";

export default async function GoogleReviews() {
  const data = await getGoogleReviews();

  return (
    <section
      aria-labelledby="reviews-heading"
      className="bg-ivory py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <div className="grid gap-12 border-b border-ink/15 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6 flex items-center gap-4 text-ink/55">
              <span aria-hidden className="h-px w-10 bg-champagne" />
              Kind words
            </p>
            <h2
              id="reviews-heading"
              className="display text-[clamp(2.8rem,7vw,7.5rem)]"
            >
              A little love
              <span className="serif-italic block text-[1.06em] leading-none text-champagne">
                from our guests.
              </span>
            </h2>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-6 lg:col-span-5 lg:justify-end">
            <div>
              <div className="flex items-baseline gap-3">
                <span className="display text-6xl">{data.rating.toFixed(1)}</span>
                <span className="text-sm text-ink/55">/ 5 on Google</span>
              </div>
              <div
                className="mt-3 flex gap-1 text-champagne"
                aria-label={`${data.rating.toFixed(1)} out of 5 stars`}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <Star key={index} aria-hidden className="size-4 fill-current" />
                ))}
              </div>
              <p className="mt-2 text-sm text-ink/55">
                {data.reviewCount.toLocaleString("en-IN")} Google reviews
              </p>
            </div>
            <a
              href={googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border-b border-ink/30 pb-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:border-ink hover:text-champagne"
            >
              Read all reviews
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>

        <div className="grid gap-x-10 gap-y-12 pt-10 md:grid-cols-3 lg:gap-x-14">
          {data.reviews.map((review) => (
            <article key={`${review.author}-${review.text}`} className="flex flex-col">
              <div className="mb-5 flex gap-1 text-champagne" aria-label="5 stars">
                {Array.from({ length: review.rating }, (_, index) => (
                  <Star key={index} aria-hidden className="size-3.5 fill-current" />
                ))}
              </div>
              <blockquote className="flex-1 text-[1.02rem] leading-relaxed text-ink/80">
                “{review.text}”
              </blockquote>
              <footer className="mt-7 flex items-baseline justify-between gap-4 border-t border-ink/15 pt-4">
                <cite className="not-italic text-sm font-semibold">{review.author}</cite>
                {review.relativeTime && (
                  <span className="text-xs text-ink/45">{review.relativeTime}</span>
                )}
              </footer>
            </article>
          ))}
        </div>
        <p className="mt-8 text-xs text-ink/45">
          {data.source === "live"
            ? "Live Google Places reviews"
            : "Recent five-star reviews from the Google Maps listing"}
        </p>
      </div>
    </section>
  );
}