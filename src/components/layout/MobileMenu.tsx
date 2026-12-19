"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { domAnimation, LazyMotion, m, useReducedMotion } from "motion/react";
import type { Link as NavLink } from "@/content/types";
import { duration, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { isCurrentPath } from "./NavLinks";

export type HeaderDoors = {
  /** The page's strong action. */
  primary: NavLink;
  /** Optional second door. */
  secondary?: NavLink;
};

type MobileMenuProps = {
  items: readonly NavLink[];
  doors: HeaderDoors;
  labels: { menu: string; close: string; title: string };
  /** Confirmed contact email, or undefined to omit the line. */
  email?: string;
};

/**
 * Mobile menu (research section 4, kora-replica.md section 3): the white pill expands
 * downward into a panel; links fade in sliding down 40px; the three bars morph to an X.
 * A disclosure, not a modal (as the reference: no overlay, page still scrolls), but with
 * a real button, `aria-expanded`, Escape to close and focus returned to the button.
 * Renders the toggle plus the panel; the panel sits under the pill row.
 */
export function MobileMenu({ items, doors, labels, email }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduceMotion = useReducedMotion() ?? false;
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);

  // Grew to desktop: close.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onChange = () => desktop.matches && setOpen(false);
    desktop.addEventListener("change", onChange);
    return () => desktop.removeEventListener("change", onChange);
  }, []);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape" && open) {
      setOpen(false);
      buttonRef.current?.focus();
    }
  };

  const item = (index: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: -40 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: duration.reveal, ease: ease.out, delay: 0.05 + index * 0.04 },
        };

  return (
    <LazyMotion features={domAnimation} strict>
      <div onKeyDown={onKeyDown} className="contents">
        <button
          ref={buttonRef}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={open ? labels.close : labels.menu}
          onClick={() => setOpen((value) => !value)}
          className="relative inline-flex size-8.5 items-center justify-center rounded-full bg-ink text-cream"
        >
          <span aria-hidden="true" className={cn("relative block h-3 w-4 transition-transform duration-(--dur-reveal) ease-snap", open && "motion-safe:rotate-180")}>
            <span className={cn("absolute inset-x-0 top-0 h-0.5 rounded-full bg-current transition-transform duration-(--dur-base)", open && "translate-y-[5px] rotate-45")} />
            <span className={cn("absolute inset-x-0 top-[5px] h-0.5 rounded-full bg-current transition-opacity duration-(--dur-base)", open && "opacity-0")} />
            <span className={cn("absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-current transition-transform duration-(--dur-base)", open && "-translate-y-[5px] -rotate-45")} />
          </span>
        </button>

        {open ? (
          <nav id={panelId} aria-label={labels.title} className="absolute inset-x-0 top-full -mt-4 rounded-b-lg bg-white px-4 pt-6 pb-4">
            <ul className="flex flex-col">
              {items.map((link, index) => {
                const current = isCurrentPath(pathname, link.href);
                return (
                  <m.li key={link.href} {...item(index)}>
                    <Link
                      href={link.href}
                      aria-current={current ? "page" : undefined}
                      onClick={() => setOpen(false)}
                      className="flex h-10.25 items-center rounded-full px-2 text-lead text-ink"
                    >
                      {link.label}
                    </Link>
                  </m.li>
                );
              })}
            </ul>
            <m.div {...item(items.length)} className="mt-4 flex flex-col gap-2">
              <Link href={doors.primary.href} onClick={() => setOpen(false)} className={cn(buttonVariants({ variant: "accent", size: "lg" }), "w-full justify-between")}>
                <span className="relative z-10">{doors.primary.label}</span>
                <span aria-hidden="true" className="size-2.5 rounded-full bg-tile" />
              </Link>
              {doors.secondary ? (
                <Link href={doors.secondary.href} onClick={() => setOpen(false)} className={cn(buttonVariants({ variant: "primary", size: "lg" }), "w-full")}>
                  {doors.secondary.label}
                </Link>
              ) : null}
              {email ? (
                <a href={`mailto:${email}`} className="mt-2 inline-flex min-h-11 items-center px-2 text-small text-ink-muted">
                  {email}
                </a>
              ) : null}
            </m.div>
          </nav>
        ) : null}
      </div>
    </LazyMotion>
  );
}
