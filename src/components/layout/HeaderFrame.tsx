"use client";

import { useEffect, useState, type ReactNode } from "react";

/**
 * The sticky <header> element. Its only job on the client is to toggle
 * `data-scrolled` after 8px of scroll so the bottom border appears.
 */
export function HeaderFrame({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <header
      data-scrolled={scrolled}
      className="sticky top-0 z-50 border-b border-transparent bg-paper transition-colors duration-(--dur-instant) ease-out data-[scrolled=true]:border-border"
    >
      {children}
    </header>
  );
}
