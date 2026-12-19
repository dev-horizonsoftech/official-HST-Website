import type { ReactNode } from "react";
import { notFound } from "next/navigation";

/**
 * Hidden preview of the Home proof sections (HS-027, Home proof engineer). Never
 * served in production, noindex, absent from sitemap.ts. Deleted at Gate 3.
 */
export default function SystemProofLayout({ children }: { children: ReactNode }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  return children;
}
