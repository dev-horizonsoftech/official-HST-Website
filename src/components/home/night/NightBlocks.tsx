import type { ReactNode } from "react";
import { HeroMotionProvider } from "../NightHeroMotion";

/** Without JS the head entrances never run, so heads render at rest (same rule as the hero's). */
const NO_SCRIPT_REST =
  "[data-load-in]{opacity:1!important;transform:none!important}";

/**
 * Wrap a page's night blocks once: the motion provider the door buttons, chevrons and entrances
 * need (LazyMotion strict, the shared pause control), and the no-JS rule that shows the heads.
 */
export function NightBlocks({ children }: { children: ReactNode }) {
  return (
    <HeroMotionProvider>
      <noscript>
        <style>{NO_SCRIPT_REST}</style>
      </noscript>
      {children}
    </HeroMotionProvider>
  );
}
