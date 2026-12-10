import type { SiteImage } from "@/lib/images";
import EditorialImage from "./EditorialImage";

type Props = {
  image: SiteImage;
  sizes: string;
  /** Tailwind aspect / sizing classes for the frame, e.g. "aspect-[4/5]". */
  className?: string;
  priority?: boolean;
  /** Subtle vertical drift while scrolling (0 disables). */
  parallax?: number;
  /** Zoom the photo slightly when the parent `.group` is hovered. */
  hoverZoom?: boolean;
  /** Clip-path reveal on scroll (driven by lib/animations). */
  reveal?: boolean;
  children?: React.ReactNode;
};

/**
 * Editorial image frame. Layers (outer → inner):
 *   [data-clip]     reveal mask
 *   [data-scale]    settle-from-zoom
 *   [data-parallax] scroll drift (image is oversized so edges never show)
 *   <img>           hover zoom via CSS
 */
export default function ImageFrame({
  image,
  sizes,
  className = "",
  priority = false,
  parallax = 0,
  hoverZoom = true,
  reveal = true,
  children,
}: Props) {
  return (
    <div
      {...(reveal ? { "data-clip": "" } : {})}
      className={`relative overflow-hidden bg-ink/90 ${className}`}
    >
      <div data-scale className="absolute inset-0">
        <div
          {...(parallax ? { "data-parallax": String(parallax) } : {})}
          className={`absolute inset-x-0 ${
            parallax ? "-inset-y-[10%]" : "inset-y-0"
          }`}
        >
          <EditorialImage
            image={image}
            sizes={sizes}
            priority={priority}
            className={
              hoverZoom
                ? "transition-transform duration-[1400ms] ease-[var(--ease-lux)] group-hover:scale-[1.06]"
                : ""
            }
          />
        </div>
      </div>
      {children}
    </div>
  );
}
