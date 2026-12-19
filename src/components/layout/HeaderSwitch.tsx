"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * The night header on every public route (docs/design/v3/pages.md section 1.1). Hidden
 * previews under /system keep today's header, except the Home hero preview.
 */
function takesNightHeader(pathname: string): boolean {
  if (pathname === "/system/hero") return true;
  return pathname !== "/system" && !pathname.startsWith("/system/");
}

/**
 * Chooses the header by route: the night header on every public route, today's header on the
 * /system previews. Both are rendered on the server; only the choice runs here, so the server
 * markup is already the right one. Retiring the old header is a later blast-radius ticket.
 */
export function HeaderSwitch({ night, children }: { night: ReactNode; children: ReactNode }) {
  const pathname = usePathname();
  return takesNightHeader(pathname) ? night : children;
}
