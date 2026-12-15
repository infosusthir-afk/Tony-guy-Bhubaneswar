import "server-only";

import Image from "next/image";
import { ArrowUpRight, Camera } from "lucide-react";

type InstagramMedia = {
  id: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
  caption?: string;
};

type InstagramResponse = { data?: InstagramMedia[] };

function safeInstagramUrl(value: string | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && ["instagram.com", "www.instagram.com"].includes(url.hostname)
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

function safeMediaUrl(value: string | undefined) {
  if (!value) return null;
  try {
    const url = new URL(value);
    const allowedHosts = ["cdninstagram.com", "fbcdn.net", "lookaside.fbsbx.com"];
    return url.protocol === "https:" && allowedHosts.some(
      (host) => url.hostname === host || url.hostname.endsWith(`.${host}`)
    )
      ? url.toString()
      : null;
  } catch {
    return null;
  }
}

async function getInstagramMedia() {
  const profileUrl = safeInstagramUrl(process.env.INSTAGRAM_PROFILE_URL);
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;
  const userId = process.env.INSTAGRAM_USER_ID;
  if (!accessToken || !userId) return { profileUrl, media: [] as InstagramMedia[] };

  const version = process.env.INSTAGRAM_GRAPH_API_VERSION ?? "v22.0";
  const endpoint = new URL(
    `https://graph.instagram.com/${version}/${encodeURIComponent(userId)}/media`
  );
  endpoint.searchParams.set(
    "fields",
    "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp"
  );
  endpoint.searchParams.set("access_token", accessToken);

  try {
    const response = await fetch(endpoint, { next: { revalidate: 3600 } });
    if (!response.ok) return { profileUrl, media: [] as InstagramMedia[] };

    const result = (await response.json()) as InstagramResponse;
    const media = (result.data ?? [])
      .filter((item) => ["IMAGE", "VIDEO", "CAROUSEL_ALBUM"].includes(item.media_type))
      .filter((item) => safeMediaUrl(item.media_url ?? item.thumbnail_url))
      .slice(0, 6);
    return { profileUrl, media };
  } catch {
    return { profileUrl, media: [] as InstagramMedia[] };
  }
}

export default async function InstagramSection() {
  const { profileUrl, media } = await getInstagramMedia();

  return (
    <section
      aria-labelledby="instagram-heading"
      className="bg-white py-24 sm:py-32 lg:py-40"
    >
      <div className="mx-auto max-w-[1600px] px-6 sm:px-10 lg:px-14">
        <div className="mb-12 flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow mb-6 flex items-center gap-4 text-ink/55">
              <span aria-hidden className="h-px w-10 bg-champagne" />
              From the studio
            </p>
            <h2 id="instagram-heading" className="display text-[clamp(2.8rem,7vw,7rem)]">
              Follow the
              <span className="serif-italic block text-[1.06em] leading-none text-champagne">
                feeling.
              </span>
            </h2>
          </div>
          {profileUrl && (
            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 border-b border-ink/30 pb-2 text-xs font-semibold uppercase tracking-[0.18em] transition-colors hover:border-ink hover:text-champagne"
            >
              <Camera aria-hidden className="size-4" />
              Follow on Instagram
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          )}
        </div>

        {media.length ? (
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {media.map((item) => {
              const imageUrl = safeMediaUrl(item.media_url ?? item.thumbnail_url);
              const permalink = safeInstagramUrl(item.permalink);
              if (!imageUrl || !permalink) return null;

              return (
                <a
                  key={item.id}
                  href={permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.caption?.slice(0, 120) || "View Instagram post"}
                  className="group relative aspect-square overflow-hidden bg-ivory"
                >
                  <Image
                    src={imageUrl}
                    alt={item.caption?.slice(0, 160) || "TONI&GUY Bhubaneswar Instagram post"}
                    fill
                    sizes="(min-width: 1024px) 16vw, (min-width: 640px) 33vw, 50vw"
                    unoptimized
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 flex items-end bg-linear-to-t from-black/60 via-transparent to-transparent p-4 text-xs leading-relaxed text-white opacity-0 transition-opacity group-hover:opacity-100">
                    {item.caption?.slice(0, 100)}
                  </span>
                </a>
              );
            })}
          </div>
        ) : (
          <div className="flex flex-col gap-6 border-y border-ink/15 py-10 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <span className="flex size-12 shrink-0 items-center justify-center border border-champagne/60 text-champagne">
                <Camera aria-hidden className="size-5" strokeWidth={1.5} />
              </span>
              <div>
                <p className="text-sm font-semibold">TONI&amp;GUY Bhubaneswar on Instagram</p>
                <p className="mt-1 text-sm text-ink/55">Studio moments, colour and the latest looks.</p>
              </div>
            </div>
            {profileUrl && (
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors hover:text-champagne"
              >
                View profile <ArrowUpRight aria-hidden className="size-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
}