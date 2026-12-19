import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Arrow } from "./arrow";

/**
 * Pill buttons (kora-replica.md section 3). Variants:
 * - `accent`: green pill, INK label (white on green fails at 2.2:1), dot at the right.
 * - `primary`: dark pill with cream label (on `.surface-ink` it becomes the cream pill).
 * - `cream`: cream pill with ink label, for dark panels.
 * - `secondary`: hairline-ringed transparent pill; `ghost`; `link`.
 * Hover (motion-safe): the label rolls (rotate 30deg, scale .78, out upward while a copy
 * rolls in) and the dot scales up to flood the pill. Reduced motion: colour change only.
 */
export const buttonVariants = cva(
  [
    "group/button relative isolate inline-flex items-center justify-center overflow-clip rounded-full whitespace-nowrap",
    "text-ui transition-[color,background-color,box-shadow] duration-(--dur-base) ease-snap",
    "disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45",
  ],
  {
    variants: {
      variant: {
        accent: "bg-green text-ink [--dot:var(--color-tile)] [--dot-fg:var(--color-ink)]",
        primary: "bg-primary text-primary-foreground [--dot:var(--color-green)] [--dot-fg:var(--color-ink)]",
        cream: "bg-cream text-ink [--dot:var(--color-green)] [--dot-fg:var(--color-ink)]",
        secondary: "text-foreground shadow-[inset_0_0_0_1px_var(--input)] hover:bg-accent",
        ghost: "text-foreground hover:bg-accent",
        link: "min-h-11 rounded-none px-0 text-foreground underline decoration-1 underline-offset-[0.22em] hover:decoration-2",
      },
      size: {
        lg: "h-14 gap-6.25 px-5 text-lead",
        md: "h-10.75 gap-6.25 px-3.75",
        sm: "h-9 gap-4 px-3.5 text-small before:absolute before:-inset-y-1 before:inset-x-0",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;
type Variant = NonNullable<ButtonVariantProps["variant"]>;

const DOT_VARIANTS: readonly Variant[] = ["accent", "primary", "cream"];

/** Label with the roll: the label rotates out upward while an aria-hidden copy rotates in. */
function ButtonLabel({ roll, children }: { roll: boolean; children: ReactNode }) {
  if (!roll) return <span className="relative z-10">{children}</span>;
  return (
    <span className="relative z-10 inline-flex overflow-clip py-0.5">
      <span className="block origin-left transition-[transform,opacity,color] duration-(--dur-base) ease-snap motion-safe:group-hover/button:text-(--dot-fg) motion-safe:group-hover/button:-translate-y-full motion-safe:group-hover/button:rotate-[-30deg] motion-safe:group-hover/button:scale-[0.78] motion-safe:group-hover/button:opacity-0">
        {children}
      </span>
      <span
        aria-hidden="true"
        className="absolute inset-0 block origin-left translate-y-full rotate-[30deg] scale-[0.78] opacity-0 transition-[transform,opacity] duration-(--dur-base) ease-snap motion-safe:group-hover/button:text-(--dot-fg) motion-safe:group-hover/button:translate-y-0 motion-safe:group-hover/button:rotate-0 motion-safe:group-hover/button:scale-100 motion-safe:group-hover/button:opacity-100"
      >
        {children}
      </span>
    </span>
  );
}

/** The 10px dot at the right end; on hover it scales up and floods the pill. */
function ButtonDot() {
  return (
    <span
      aria-hidden="true"
      className="relative size-2.5 shrink-0 rounded-full bg-(--dot) transition-transform duration-(--dur-reveal) ease-snap motion-safe:group-hover/button:scale-[40]"
    />
  );
}

function ButtonArrow() {
  return (
    <Arrow className="relative z-10 motion-safe:group-hover/button:translate-x-[3px] motion-safe:group-focus-visible/button:translate-x-[3px]" />
  );
}

function Spinner() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false" className="relative z-10 shrink-0 motion-safe:animate-spin">
      <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
      <path d="M8 1.75A6.25 6.25 0 0 1 14.25 8" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function Trailing({ variant, arrow, dot, loading }: { variant: Variant; arrow: boolean; dot?: boolean; loading?: boolean }) {
  if (loading) return <Spinner />;
  if (arrow) return <ButtonArrow />;
  if (dot ?? DOT_VARIANTS.includes(variant)) return <ButtonDot />;
  return null;
}

type ExtraProps = {
  /** Trailing arrow instead of the dot. */
  arrow?: boolean;
  /** Show the dot (default: on for accent, primary and cream). */
  dot?: boolean;
};

type ButtonProps = ComponentProps<"button"> &
  ButtonVariantProps &
  ExtraProps & {
    /** Busy state: spinner replaces the dot or arrow, `aria-busy` set. */
    loading?: boolean;
  };

export function Button({
  className,
  variant,
  size,
  arrow = false,
  dot,
  loading = false,
  children,
  type = "button",
  ...props
}: ButtonProps) {
  const v: Variant = variant ?? "primary";
  return (
    <button
      type={type}
      data-motion="transform"
      aria-busy={loading || undefined}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      <ButtonLabel roll={DOT_VARIANTS.includes(v)}>{children}</ButtonLabel>
      <Trailing variant={v} arrow={arrow} dot={dot} loading={loading} />
    </button>
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "children"> &
  ButtonVariantProps &
  ExtraProps & {
    children: ReactNode;
  };

/** A link styled as a button. Internal routes and in-page anchors only (standalone rule). */
export function ButtonLink({ className, variant, size, arrow = false, dot, children, ...props }: ButtonLinkProps) {
  const v: Variant = variant ?? "primary";
  return (
    <Link data-motion="transform" className={cn(buttonVariants({ variant, size }), className)} {...props}>
      <ButtonLabel roll={DOT_VARIANTS.includes(v)}>{children}</ButtonLabel>
      <Trailing variant={v} arrow={arrow} dot={dot} />
    </Link>
  );
}
