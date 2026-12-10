import Image from "next/image";
import Link from "next/link";
import { salon } from "@/lib/salon";

type Props = {
  /** "light" = white logo (for dark backgrounds), "dark" = black logo. */
  tone?: "light" | "dark";
  className?: string;
  priority?: boolean;
  asLink?: boolean;
};

const SRC = {
  light: "/brand/toniguy-infocity-white.png",
  dark: "/brand/toniguy-infocity-black.png",
} as const;

/**
 * The supplied TONI&GUY Infocity logo, unaltered. The PNGs are the original artwork
 * with its white box removed (transparent), cropped to the artwork bounds.
 */
export default function Logo({
  tone = "dark",
  className = "w-32",
  priority = false,
  asLink = true,
}: Props) {
  const img = (
    <Image
      src={SRC[tone]}
      alt={`${salon.fullName} logo`}
      width={1004}
      height={251}
      priority={priority}
      className="h-auto w-full"
    />
  );

  if (!asLink) return <span className={`block ${className}`}>{img}</span>;

  return (
    <Link
      href="/"
      aria-label={`${salon.name} Infocity – home`}
      className={`block ${className}`}
    >
      {img}
    </Link>
  );
}
