import type { ReactNode } from "react";
import { notFound } from "next/navigation";

/**
 * Hidden content-system preview (HS-027, Engineer 2). Never served in
 * production, noindex on every page, absent from sitemap.ts (which lists only
 * content page metadata). Deleted at Gate 3.
 */
export default function SystemContentLayout({ children }: { children: ReactNode }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  return children;
}
