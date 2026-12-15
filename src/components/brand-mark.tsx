import Link from "next/link";
import { cn } from "@/lib/utils";

/** Light-mode app mark: purple rounded square with the Orizon symbol. */
export const LOGO_LIGHT_SRC = "/images/logo-light.jpg";
/** Dark-mode app mark: gradient symbol on deep navy. */
export const LOGO_DARK_SRC = "/images/logo-dark.jpg";

export function BrandLogo({
  size = 36,
  className,
}: {
  size?: number;
  className?: string;
}) {
  // The Orizon ring from the app icon, drawn in the ward palette.
  return (
    <svg viewBox="0 0 512 512" width={size} height={size} aria-hidden="true" className={cn("shrink-0 rounded-[9px]", className)}>
      <rect width="512" height="512" fill="#12332e" />
      <circle cx="256" cy="256" r="142" fill="none" stroke="#f4f7f6" strokeWidth="54" />
      <path d="M356 155a142 142 0 0 1 0 202" fill="none" stroke="#4fc2a3" strokeWidth="54" strokeLinecap="round" />
    </svg>
  );
}

export function BrandMark({
  compact = false,
  href = "/dashboard",
  showTagline = true,
  className,
}: {
  compact?: boolean;
  href?: string;
  showTagline?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex min-h-11 items-center gap-3 rounded-[10px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent",
        className,
      )}
      aria-label={href === "/" ? "Orizon home" : "Orizon dashboard"}
    >
      <BrandLogo />
      {!compact ? (
        showTagline ? (
          <span>
            <span className="block text-[15px] font-semibold tracking-[-0.02em] text-foreground">
              Orizon
            </span>
            <span className="block text-[11px] text-muted">Clinical toolkit for students</span>
          </span>
        ) : (
          <span className="text-base font-semibold tracking-[-0.025em] text-foreground">Orizon</span>
        )
      ) : null}
    </Link>
  );
}
