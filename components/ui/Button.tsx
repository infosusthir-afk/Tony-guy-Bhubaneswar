import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Variant = "light" | "dark" | "outline-light" | "outline-dark";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  className?: string;
  arrow?: boolean;
  ariaLabel?: string;
  onClick?: () => void;
};

/**
 * Each variant = resting surface + a fill that sweeps up on hover (pure CSS,
 * GPU-friendly). `fill` is the sweep colour; `hoverText` is the text colour once swept.
 */
const variants: Record<
  Variant,
  { base: string; fill: string; hoverText: string }
> = {
  light: {
    base: "bg-paper text-ink border-paper",
    fill: "bg-champagne",
    hoverText: "group-hover:text-ink",
  },
  dark: {
    base: "bg-ink text-paper border-ink",
    fill: "bg-champagne",
    hoverText: "group-hover:text-ink",
  },
  "outline-light": {
    base: "bg-transparent text-paper border-paper/50",
    fill: "bg-paper",
    hoverText: "group-hover:text-ink",
  },
  "outline-dark": {
    base: "bg-transparent text-ink border-ink/40",
    fill: "bg-ink",
    hoverText: "group-hover:text-paper",
  },
};

const isExternal = (href: string) => /^(https?:|tel:|mailto:)/.test(href);

export default function Button({
  href,
  children,
  variant = "dark",
  className = "",
  arrow = true,
  ariaLabel,
  onClick,
}: Props) {
  const v = variants[variant];
  const classes = `group relative inline-flex items-center justify-center overflow-hidden border px-7 py-4 text-[0.7rem] font-semibold uppercase tracking-[0.22em] transition-colors duration-500 ${v.base} ${className}`;

  const inner = (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-full transition-transform duration-500 ease-[var(--ease-lux)] group-hover:translate-y-0 group-focus-visible:translate-y-0 ${v.fill}`}
      />
      <span
        className={`relative z-10 flex items-center gap-3 transition-colors duration-500 ${v.hoverText}`}
      >
        {children}
        {arrow && (
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.75}
          />
        )}
      </span>
    </>
  );

  if (isExternal(href)) {
    const newTab = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        aria-label={ariaLabel}
        onClick={onClick}
        {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} aria-label={ariaLabel} onClick={onClick}>
      {inner}
    </Link>
  );
}
