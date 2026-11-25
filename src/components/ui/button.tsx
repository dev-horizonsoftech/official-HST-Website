import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { Arrow } from "./arrow";

/**
 * Button styles from design-system section 8. On `.surface-ink` the tokens
 * invert automatically (primary becomes paper on ink). No per-component focus
 * ring: the global :focus-visible outline is the only ring.
 */
export const buttonVariants = cva(
  [
    "group/button inline-flex items-center justify-center gap-2 rounded-md font-medium tracking-[-0.005em] whitespace-nowrap",
    "transition-[color,background-color,border-color,transform] duration-(--dur-instant) ease-out",
    "disabled:cursor-not-allowed disabled:opacity-45 aria-disabled:cursor-not-allowed aria-disabled:opacity-45",
  ],
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover active:translate-y-px",
        secondary:
          "border border-input bg-transparent text-foreground hover:border-foreground hover:bg-card active:translate-y-px",
        link: "min-h-11 px-0 text-foreground underline decoration-signal decoration-1 underline-offset-[0.22em] hover:decoration-2",
      },
      size: {
        md: "h-12 px-5 text-[0.9375rem] leading-none",
        sm: "h-10 px-4 text-small leading-none",
      },
    },
    compoundVariants: [{ variant: "link", className: "h-auto px-0" }],
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

type ButtonProps = ComponentProps<"button"> &
  ButtonVariantProps & {
    /** Show the trailing arrow. */
    arrow?: boolean;
  };

export function Button({ className, variant, size, arrow = false, children, type = "button", ...props }: ButtonProps) {
  return (
    <button
      type={type}
      data-motion="transform"
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {children}
      {arrow ? <Arrow className="group-hover/button:translate-x-[3px]" /> : null}
    </button>
  );
}

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "children"> &
  ButtonVariantProps & {
    children: ReactNode;
    arrow?: boolean;
  };

/** A link styled as a button (every "Book a call"). Internal routes only. */
export function ButtonLink({ className, variant, size, arrow = false, children, ...props }: ButtonLinkProps) {
  return (
    <Link data-motion="transform" className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
      {arrow ? <Arrow className="group-hover/button:translate-x-[3px]" /> : null}
    </Link>
  );
}
