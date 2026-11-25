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
 * Navigational link with a trailing arrow (design-system section 8, Link).
 * Internal routes, in-page anchors, mailto: and tel: only (standalone rule).
 */
export function ArrowLink({ href, children, className }: ArrowLinkProps) {
  const classes = cn(
    "group/arrow inline-flex min-h-11 items-center gap-2 text-[0.9375rem] font-medium text-foreground",
    className,
  );
  const content = (
    <>
      <span className="decoration-signal decoration-1 underline-offset-[0.22em] group-hover/arrow:underline">
        {children}
      </span>
      <Arrow className="group-hover/arrow:translate-x-[3px]" />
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
