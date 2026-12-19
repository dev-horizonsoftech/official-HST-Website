"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Link as NavLink } from "@/content/types";
import { cn } from "@/lib/utils";

/** True for the link's own route and everything under it. */
export function isCurrentPath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/**
 * Header links (kora-replica.md section 3, research section 5): 15/22.5 weight 600 ink;
 * on hover and focus a dark pill appears behind the label and the label inverts (320ms).
 * The current route keeps a hairline pill.
 */
export function NavLinks({ items }: { items: readonly NavLink[] }) {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-4">
      {items.map((item) => {
        const current = isCurrentPath(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "relative isolate inline-flex h-10 items-center rounded-full px-3 text-ui text-ink",
                "transition-colors duration-(--dur-base) ease-snap hover:text-cream focus-visible:text-cream",
                "before:absolute before:inset-0 before:-z-10 before:rounded-full before:bg-ink before:opacity-0",
                "before:transition-opacity before:duration-(--dur-base) before:ease-snap hover:before:opacity-100 focus-visible:before:opacity-100",
                current && "after:absolute after:inset-x-3 after:bottom-1.5 after:h-0.5 after:rounded-full after:bg-green",
              )}
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
