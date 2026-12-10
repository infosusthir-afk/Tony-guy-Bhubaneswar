type Props = {
  eyebrow?: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  as?: "h1" | "h2" | "h3";
  className?: string;
  /** Tailwind size classes for the heading. */
  size?: string;
};

/** Eyebrow + oversized display heading with scroll reveal. */
export default function SectionHeading({
  eyebrow,
  children,
  tone = "dark",
  as: Tag = "h2",
  className = "",
  size = "text-[clamp(2.6rem,7.2vw,6.5rem)]",
}: Props) {
  return (
    <div className={className}>
      {eyebrow && (
        <p
          data-reveal
          className={`eyebrow mb-6 flex items-center gap-4 ${
            tone === "light" ? "text-champagne" : "text-ink/70"
          }`}
        >
          <span aria-hidden className="h-px w-10 bg-champagne" />
          {eyebrow}
        </p>
      )}
      <Tag
        data-reveal
        data-reveal-delay="0.1"
        className={`display ${size} ${tone === "light" ? "text-paper" : "text-ink"}`}
      >
        {children}
      </Tag>
    </div>
  );
}
