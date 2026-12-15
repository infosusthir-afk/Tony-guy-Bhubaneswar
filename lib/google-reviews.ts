import "server-only";

export type GoogleReview = {
  author: string;
  rating: number;
  text: string;
  relativeTime?: string;
};

export type GoogleReviewsData = {
  rating: number;
  reviewCount: number;
  reviews: GoogleReview[];
  source: "snapshot" | "live";
};

const googleMapsUrl =
  "https://www.google.com/maps/place/TONI%26GUY+SALON+BHUBANESWAR/@20.3470571,85.8073569,817m/data=!3m2!1e3!4b1!4m6!3m5!1s0x3a19090b86b83bb3:0x43f92f05a703105f!8m2!3d20.3470571!4d85.8073569!16s%2Fg%2F11zj2nwdzh";

const snapshot: GoogleReviewsData = {
  rating: 4.9,
  reviewCount: 294,
  source: "snapshot",
  reviews: [
    {
      author: "Puspita Sahu",
      rating: 5,
      text: "Premium salon with best services! From Hair, Skin, Korean Hairspa, Body Spa to Nails - everything is top class. Very hygienic and customer-friendly. Must visit place in Infocity..",
    },
    {
      author: "Trupti Rout",
      rating: 5,
      text: "A perfect destination for all your grooming needs. Me and my sister visited. We were warmly welcomed by Sradha.",
    },
    {
      author: "Lyrics Amigo",
      rating: 5,
      text: "Tried the korean hair spa and it was so relaxing and amazing that i didn’t even realise i fell asleep. Shraddha di was so talented with her hands and was so polite during the entire process.",
    },
  ],
};

type PlacesReview = {
  rating?: number;
  text?: { text?: string };
  authorAttribution?: { displayName?: string };
  relativePublishTimeDescription?: string;
  publishTime?: string;
};

type PlacesResponse = {
  places?: Array<{
    rating?: number;
    userRatingCount?: number;
    reviews?: PlacesReview[];
  }>;
};

export async function getGoogleReviews(): Promise<GoogleReviewsData> {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY;
  if (!apiKey) return snapshot;

  try {
    const response = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "places.rating,places.userRatingCount,places.reviews",
      },
      body: JSON.stringify({
        textQuery: "TONI&GUY Salon Bhubaneswar Infocity",
        regionCode: "IN",
        locationBias: {
          circle: {
            center: { latitude: 20.3470571, longitude: 85.8073569 },
            radius: 1000,
          },
        },
      }),
      next: { revalidate: 3600 },
    });

    if (!response.ok) return snapshot;

    const data = (await response.json()) as PlacesResponse;
    const place = data.places?.[0];
    if (!place) return snapshot;

    const reviews = (place.reviews ?? [])
      .filter((review) => (review.rating ?? 0) > 4 && review.text?.text?.trim())
      .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
      .map((review) => ({
        author: review.authorAttribution?.displayName ?? "Google reviewer",
        rating: review.rating ?? 5,
        text: review.text?.text?.trim() ?? "",
        relativeTime: review.relativePublishTimeDescription ?? "",
      }));

    return {
      rating: place.rating ?? snapshot.rating,
      reviewCount: place.userRatingCount ?? snapshot.reviewCount,
      reviews: reviews.length ? reviews : snapshot.reviews,
      source: "live",
    };
  } catch {
    return snapshot;
  }
}

export { googleMapsUrl };