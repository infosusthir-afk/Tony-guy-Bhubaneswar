import type { MetadataRoute } from "next";
import { salon } from "@/lib/salon";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: salon.url },
    { url: `${salon.url}/services` },
    { url: `${salon.url}/spa` },
  ];
}
