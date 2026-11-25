"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Link as NavLink } from "@/content/types";
import { cn } from "@/lib/utils";

/** True for the link's own route and everything under it (Services stays current on /services/*). */
export function isCurrentPath(pathname: string, href: string): boolean {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

/** Desktop primary navigation links with `aria-current` and the ember underline. */
export function NavLinks({ items }: { items: readonly NavLink[] }) {
  const pathname = usePathname();

  return (
    <ul className="flex items-center gap-8">
      {items.map((item) => {
        const current = isCurrentPath(pathname, item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={cn(
                "relative inline-flex min-h-11 items-center text-[0.9375rem] font-medium text-soft transition-colors duration-(--dur-instant) ease-out hover:text-foreground",
                "after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:scale-x-0 after:bg-signal",
                current && "text-foreground after:scale-x-100",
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
