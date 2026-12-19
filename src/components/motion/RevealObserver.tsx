"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

const SELECTOR = "[data-reveal]:not([data-revealed])";

let observer: IntersectionObserver | undefined;

function getObserver(): IntersectionObserver {
  observer ??= new IntersectionObserver(
    (entries, self) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.setAttribute("data-revealed", "");
        self.unobserve(entry.target);
      }
    },
    { rootMargin: "0px 0px -12% 0px", threshold: 0 },
  );
  return observer;
}

/**
 * The only client piece of the reveal system (motion.md section 2). On mount and
 * on every route change: everything already in the first viewport is marked
 * revealed (it never animates), everything below is observed, and only then is
 * `html[data-reveal-ready]` set, which is what lets the CSS hide unrevealed
 * blocks. Rendered once, in the root layout. Renders nothing.
 */
export function RevealObserver() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const io = getObserver();
    const fold = window.innerHeight * 0.9;

    for (const element of document.querySelectorAll(SELECTOR)) {
      if (element.getBoundingClientRect().top < fold) {
        element.setAttribute("data-revealed", "");
      } else {
        io.observe(element);
      }
    }

    document.documentElement.dataset.revealReady = "";
    // Drop the previous page's targets; the next run observes the new page's.
    return () => io.disconnect();
  }, [pathname]);

  return null;
}
