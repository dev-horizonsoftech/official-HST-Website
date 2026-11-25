import { IBM_Plex_Mono, Instrument_Sans, Newsreader } from "next/font/google";

/** Display: h1, h2, statements. Variable weight with the optical-size axis. */
export const newsreader = Newsreader({
  subsets: ["latin"],
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz"],
  variable: "--font-newsreader",
});

/** Body and UI. Variable weight 400 to 700. */
export const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-instrument-sans",
});

/** Eyebrows, numerals, meta. Small labels only, so not preloaded. */
export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500"],
  preload: false,
  variable: "--font-plex-mono",
});

export const fontVariables = [newsreader.variable, instrumentSans.variable, plexMono.variable].join(" ");
