"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import { createPortal } from "react-dom";
import { menuPicture } from "@/content/media";
import type { NightMenuContent } from "@/content/nav";
import { menuDropTransition } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { NightGrain } from "./NightLayers";
import { isCurrentPath } from "./NavLinks";

type NightMenuProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Company name, the small line above the statement. */
  brand: string;
  content: NightMenuContent;
  labels: { menu: string; close: string; title: string };
  /** Confirmed contact email, or undefined to omit the line. */
  email?: string;
  /** Confirmed address for the left foot line (the strict gate, as SiteFooter), or undefined for none. */
  address?: string;
};

const noop = () => () => {};

/** "Dec 14, 2026" (round3/spec.md section 2). */
const DATE_FORMAT = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" });

/** Date line: Geist Mono 13/18.2, weight 200 (the reference). */
const DATE = "font-label text-[0.8125rem]/[1.4] font-extralight";

/** A hot-linked menu picture: cover, greyscale, exclusion over the night base, under scrim and grain. */
const PICTURE = "absolute inset-0 -z-20 size-full object-cover mix-blend-exclusion grayscale";

/** A 20px up-right arrow, filling its clipped box. */
function Arrow({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={cn("absolute inset-0 size-5 transition-[translate] duration-[330ms] ease-snap motion-reduce:transition-none", className)}
    >
      <path d="M6 14L14 6M8 6h6v6" />
    </svg>
  );
}

/** Mono label: Geist Mono 13/16.9, uppercase. */
const LABEL = "font-label text-[0.8125rem]/[1.3] tracking-[0.02em] uppercase";

type DropVars = CSSProperties & { "--drop": string };

/** A menu half's drop (motion-audit.md section 6): translate only, no fade; reduced motion: no travel. */
const DROP = "[transition:var(--drop)] motion-reduce:translate-none motion-reduce:[transition:none]";


/**
 * The night header's menu (HS-058 menu part; direction.md section 7 and 9.0 H; body-spec.md H):
 * the two-line button that crosses into a close mark, and a full-screen overlay whose two halves
 * drop in from above on open and rise back out on close (HS-073). At 1024 and up (HS-077,
 * direction.md 7a): the statement over the dot-field picture (left, full height), the link
 * columns on day under grain (top right), and the building photograph with today's date
 * (bottom right). Pictures hot-linked behind `useReferenceImages`; without them both panels are
 * night with grain. Under 1024 the day link panel alone, with the date, under the header's band. Open: focus moves to the first link, every
 * other child of <body> except the header is inert, the page does not scroll, Escape closes and
 * focus returns to the button; `aria-expanded` and the label follow the state.
 */
export function NightMenu({ open, onOpenChange, brand, content, labels, email, address }: NightMenuProps) {
  const panelId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const mounted = useSyncExternalStore(noop, () => true, () => false);
  // The pictures load on first intent to open (pointer over or focus on the button), never before.
  const [primed, setPrimed] = useState(false);
  const prime = () => setPrimed(true);

  const close = (returnFocus: boolean) => {
    onOpenChange(false);
    if (returnFocus) buttonRef.current?.focus();
  };

  // A route change closes the menu (a link was followed).
  const lastPath = useRef(pathname);
  useEffect(() => {
    if (lastPath.current !== pathname && open) onOpenChange(false);
    lastPath.current = pathname;
  }, [pathname, open, onOpenChange]);

  useEffect(() => {
    if (!open) return;
    const headerEl = buttonRef.current?.closest("header") ?? null;
    const overlay = overlayRef.current;

    // Everything behind the menu is inert; the header (logo and close button) stays live.
    const made: Element[] = [];
    for (const child of Array.from(document.body.children)) {
      if ((headerEl && child.contains(headerEl)) || (overlay && child.contains(overlay))) continue;
      if (!child.hasAttribute("inert")) {
        child.setAttribute("inert", "");
        made.push(child);
      }
    }

    // Scroll lock.
    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      onOpenChange(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("keydown", onKeyDown);

    // preventScroll: the first link is still above the viewport mid-drop.
    overlay?.querySelector<HTMLElement>("a[href]")?.focus({ preventScroll: true });

    return () => {
      made.forEach((element) => element.removeAttribute("inert"));
      root.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onOpenChange]);

  const statementPicture = primed ? menuPicture("statement") : undefined;
  const buildingPicture = primed ? menuPicture("building") : undefined;
  // The overlay renders on the client only (portal after mount), so the date never meets server markup.
  const today = mounted ? DATE_FORMAT.format(new Date()) : "";

  const overlay = (
    <div
      ref={overlayRef}
      id={panelId}
      inert={!open}
      className={cn(
        "fixed inset-0 z-40 grid grid-cols-1 overflow-hidden lg:grid-cols-2",
        // Visible at once on open (so focus can land); hidden only once both halves have risen out.
        open ? "visible" : "invisible transition-[visibility] delay-[660ms] duration-0 motion-reduce:delay-0",
      )}
    >
      {/* Left half, full height: night, the dot-field picture (exclusion), the scrim, grain, then the statement. */}
      <div
        style={{ "--drop": menuDropTransition("left") } as DropVars}
        className={cn(
          DROP,
          "relative isolate hidden flex-col justify-center bg-night px-[24.3%] text-on-night lg:flex",
          open ? "translate-y-0" : "-translate-y-full",
        )}
      >
        {statementPicture ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element -- hot-linked sample picture, plain <img> as MediaSlot does */}
            <img src={statementPicture} alt="" decoding="async" className={PICTURE} />
            <div aria-hidden="true" className="absolute inset-0 -z-20 bg-night-scrim" />
          </>
        ) : null}
        <NightGrain />
        <p className="text-base/[1.7] font-normal text-on-night">{brand}</p>
        <p className="mt-0.5 max-w-[369px] text-[2.75rem]/[1.1] font-normal tracking-[-0.03em]">{content.statement}</p>
        {address ? <p className={cn(LABEL, "absolute bottom-10 left-10 text-on-night-2")}>{address}</p> : null}
      </div>

      {/* Right half: the link columns on day (under the grain) over the building photograph. Under 1024: the links only. */}
      <div
        style={{ "--drop": menuDropTransition("right") } as DropVars}
        className={cn(DROP, "flex min-h-0 flex-col", open ? "translate-y-0" : "-translate-y-full")}
      >
        <div className="relative isolate min-h-0 flex-1 overflow-y-auto bg-day px-5 pt-[118px] pb-10 text-on-day [--ring-halo:var(--color-day)] [--ring:var(--color-on-day)] md:px-6 lg:flex-none lg:basis-1/2 lg:px-0 lg:pt-[96px] lg:pb-0 lg:pl-[24.3%]">
          <NightGrain />
          {/* One landmark for the menu; each column is a list named by its mono label. */}
          <nav aria-label={labels.title} className="flex flex-col gap-10 sm:flex-row sm:gap-18 lg:grid lg:grid-cols-[190px_auto] lg:gap-0">
            {content.groups.map((group) => (
              <div key={group.id}>
                <p id={`${panelId}-${group.id}`} className={cn(LABEL, "text-on-day-2")}>
                  {group.heading}
                </p>
                <ul aria-labelledby={`${panelId}-${group.id}`} className="mt-3 lg:mt-[20.6px]">
                  {group.links.map((link) => (
                    <li key={link.href} className="flex h-[37.5px] items-center">
                      <Link
                        href={link.href}
                        aria-current={isCurrentPath(pathname, link.href) ? "page" : undefined}
                        onClick={() => close(false)}
                        className="group/menu inline-flex min-h-[38px] items-center gap-0.5 text-[1.125rem]/[1.2] tracking-[-0.01em]"
                      >
                        {/* The bold copy reserves the hover width, so nothing moves when the label thickens. */}
                        <span className="inline-grid">
                          <span aria-hidden="true" className="invisible col-start-1 row-start-1 font-bold">
                            {link.label}
                          </span>
                          <span className="col-start-1 row-start-1 font-medium opacity-80 group-hover/menu:font-bold group-hover/menu:opacity-100 group-focus-visible/menu:font-bold group-focus-visible/menu:opacity-100">
                            {link.label}
                          </span>
                        </span>
                        {/* 20px arrow box: at rest the first arrow fills it; on hover it leaves up and right while
                            the second enters from 17px left and 14px below. Reduced motion: no swap. */}
                        <span aria-hidden="true" className="relative size-5 shrink-0 overflow-hidden opacity-80 group-hover/menu:opacity-100 group-focus-visible/menu:opacity-100">
                          <Arrow className="motion-safe:group-hover/menu:translate-x-3.5 motion-safe:group-hover/menu:-translate-y-3.5 motion-safe:group-focus-visible/menu:translate-x-3.5 motion-safe:group-focus-visible/menu:-translate-y-3.5" />
                          <Arrow className="-translate-x-[17px] translate-y-3.5 group-hover/menu:translate-0 group-focus-visible/menu:translate-0 motion-reduce:hidden" />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
          {email ? (
            <a href={`mailto:${email}`} className={cn(LABEL, "mt-10 inline-block text-on-day-2 lg:hidden")}>
              {email}
            </a>
          ) : null}
          <p className={cn(DATE, "mt-10 text-on-day-2 lg:hidden")}>{today}</p>
        </div>

        {/* Bottom right: night, the building photograph (exclusion), a foot gradient, grain, the date. */}
        <div className="relative isolate hidden basis-1/2 overflow-hidden bg-night text-on-night lg:block">
          {buildingPicture ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element -- hot-linked sample picture, plain <img> as MediaSlot does */}
              <img src={buildingPicture} alt="" decoding="async" className={PICTURE} />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-20 h-[140px] bg-linear-to-t from-night-scrim-strong to-transparent" />
            </>
          ) : null}
          <NightGrain />
          <p className={cn(DATE, "absolute bottom-[39.8px] left-10")}>{today}</p>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        aria-label={open ? labels.close : labels.menu}
        onPointerEnter={prime}
        onFocus={prime}
        onClick={() => {
          prime();
          if (open) close(true);
          else onOpenChange(true);
        }}
        className={cn(
          "relative -mr-1.5 inline-flex size-11 items-center justify-center transition-colors duration-300 motion-reduce:transition-none",
          open && "lg:text-on-mist lg:[--ring-halo:var(--color-mist)] lg:[--ring:var(--color-on-mist)]",
        )}
      >
        {/* Two 32 x 2 bars, 9px apart; open: they rotate +30 and -30 degrees about the centre into a cross. */}
        <span aria-hidden="true" className="relative block h-[11px] w-8">
          <span className={cn("absolute inset-x-0 top-0 h-[2px] bg-current transition-transform duration-[450ms] ease-snap motion-reduce:transition-none", open && "translate-y-[4.5px] rotate-30")} />
          <span className={cn("absolute inset-x-0 bottom-0 h-[2px] bg-current transition-transform duration-[450ms] ease-snap motion-reduce:transition-none", open && "-translate-y-[4.5px] -rotate-30")} />
        </span>
      </button>
      {mounted ? createPortal(overlay, document.body) : null}
    </>
  );
}
