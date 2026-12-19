import type { ReactNode } from "react";
import { notFound } from "next/navigation";

/**
 * Hidden preview of the Home night hero (HS-057), checked here before Home switches over.
 * Never served in production, noindex, absent from sitemap.ts. Deleted at Gate 3.
 */
export default function SystemHeroLayout({ children }: { children: ReactNode }) {
  if (process.env.VERCEL_ENV === "production") notFound();
  return children;
}
