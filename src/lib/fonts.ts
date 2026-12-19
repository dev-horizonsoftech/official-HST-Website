import { Geist_Mono, Manrope } from "next/font/google";

/** The one family (kora-replica.md section 2): headings 400, running text 600. Variable weight. */
export const manrope = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

/** Small labels only (docs/design/v3/direction.md section 2), read through the `--font-label` token.
 *  Variable weight: labels render at 300 and the menu date at 200 (direction.md section 7b). */
export const geistMono = Geist_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-geist-mono",
});

export const fontVariables = `${manrope.variable} ${geistMono.variable}`;
