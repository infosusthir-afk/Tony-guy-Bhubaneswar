"use client";

import Image from "next/image";
import { useState } from "react";
import type { SiteImage } from "@/lib/images";

type Props = {
  image: SiteImage;
  sizes: string;
  priority?: boolean;
  className?: string;
};

/**
 * next/image wrapper that fills its parent. If a remote photo fails to load,
 * it degrades to a tonal gradient instead of a broken-image icon, so layouts
 * never collapse while photography is being swapped.
 */
export default function EditorialImage({
  image,
  sizes,
  priority = false,
  className = "",
}: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={image.alt}
        className={`absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#3a3226,#0c0b09_70%)] ${className}`}
      />
    );
  }

  return (
    <Image
      src={image.src}
      alt={image.alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={85}
      loading={priority ? undefined : "lazy"}
      onError={() => setFailed(true)}
      style={{ objectPosition: image.position ?? "50% 50%" }}
      className={`object-cover ${className}`}
    />
  );
}
