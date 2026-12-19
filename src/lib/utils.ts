import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge does not know the design-system type scale, so without this
 * `text-h1` would be read as a text color and dropped next to `text-soft`.
 * Keep this list in step with the `--text-*` tokens in globals.css.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["hero", "lead-hero", "field", "card-title", "display", "h1", "h2", "statement", "panel", "figure", "heading-lg", "emphasis", "numeral", "title", "h3", "h4", "menu", "lead", "body", "ui", "small", "label", "eyebrow", "meta"],
    },
  },
});

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
