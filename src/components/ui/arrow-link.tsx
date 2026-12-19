import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Arrow } from "./arrow";

type ArrowLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
};

/**
 * Navigational link with a trailing arrow (components.md A2). Underline in
 * `signal` on hover and focus; the arrow nudges only when motion is allowed.
 * Internal routes, in-page anchors, mailto: and tel: only (standalone rule).
 */
export function ArrowLink({ href, children, className }: ArrowLinkProps) {
  const classes = cn("group/arrow inline-flex min-h-11 items-center gap-2 text-ui text-foreground", className);
  const content = (
    <>
      <span className="decoration-signal decoration-1 underline-offset-[0.22em] group-hover/arrow:underline group-focus-visible/arrow:underline">
        {children}
      </span>
      <Arrow className="motion-safe:group-hover/arrow:translate-x-[3px] motion-safe:group-focus-visible/arrow:translate-x-[3px]" />
    </>
  );

  if (href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("#")) {
    return (
      <a href={href} className={classes} data-motion="transform">
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} data-motion="transform">
      {content}
    </Link>
  );
}
