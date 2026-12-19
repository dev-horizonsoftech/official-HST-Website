"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { domAnimation, LazyMotion, m, useReducedMotion } from "motion/react";
import type { NightMenuContent } from "@/content/nav";
import type { Link as NavLink } from "@/content/types";
import { heroSpring } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { isCurrentPath } from "./NavLinks";
import { NightMenu } from "./NightMenu";
import { Wordmark } from "./Wordmark";

type NightHeaderProps = {
  name: string;
  homeLabel: string;
  menu: NightMenuContent;
  /** The bar's links at 1024 and up (HS-076). */
  nav: { label: string; links: readonly NavLink[] };
  labels: { menu: string; close: string; title: string };
  email?: string;
};

/** Links always show above this scroll position (direction.md 7b). */
const TOP_ZONE = 80;
/** An upward scroll of this many pixels brings the links back. */
const SHOW_AFTER_UP = 8;
type Theme = "night" | "day";

/** Tone at one point below the header: the nearest solid background or `data-theme` up from the page element there. */
function toneAtPoint(x: number, y: number, header: HTMLElement): Theme | "video" | null {
  for (const element of document.elementsFromPoint(x, y)) {
    if (header.contains(element)) continue;
    // A video's brightness cannot be read; the caller decides what that means.
    if (element instanceof HTMLVideoElement) return "video";
    for (let node: Element | null = element; node && node !== document.body; node = node.parentElement) {
      const bg = getComputedStyle(node).backgroundColor;
      const [r, g, b, a = 1] = bg.startsWith("rgb") ? (bg.match(/[\d.]+/g) ?? []).map(Number) : [0, 0, 0, 0];
      if (a > 0.5) return 0.2126 * r + 0.7152 * g + 0.0722 * b > 128 ? "day" : "night";
      const theme = node instanceof HTMLElement ? node.dataset.theme : undefined;
      if (theme) return theme === "day" ? "day" : "night";
    }
    // Pages not yet on v3 show the page surface (body) itself under the header.
    const [r, g, b] = (getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) ?? ["0", "0", "0"]).map(Number);
    return 0.2126 * r + 0.7152 * g + 0.0722 * b > 128 ? "day" : "night";
  }
  return null;
}

/** A tone, or a tone over a mixed surface (`-mixed`: the logo or icon gets its local backing). */
type Reading = Theme | "night-mixed" | "day-mixed";

/* Feathered square backing (direction.md 7b item 2, revised): 8px out above and below, 16px
 * at the sides, radius 0, every edge faded over 16px with a mask, blur 8px, 0.70 of the tone. */
const BACKING_BASE =
  "pointer-events-none absolute -inset-x-4 -inset-y-2 -z-10 opacity-0 backdrop-blur-[8px] transition-opacity duration-150 motion-reduce:transition-none [mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent),linear-gradient(to_bottom,transparent,black_16px,black_calc(100%-16px),transparent)] [mask-composite:intersect] [-webkit-mask-image:linear-gradient(to_right,transparent,black_16px,black_calc(100%-16px),transparent),linear-gradient(to_bottom,transparent,black_16px,black_calc(100%-16px),transparent)] [-webkit-mask-composite:source-in]";

/** The backing's own classes: tone fill, shown only when `on`. */
function backing(reading: Reading, on: boolean): string {
  return cn(BACKING_BASE, reading.startsWith("day") ? "bg-day/70" : "bg-night/70", on && "opacity-100");
}

/**
 * Tone under one header element (HS-081 follow-up): a vote over a 5 x 3 grid of points in
 * the element's box, so it follows the area under it. A picture panel inside a day section
 * reads as night, and a small button partly under the logo does not decide alone. Ties and
 * unknowns are night.
 */
function toneUnder(target: Element | null, header: HTMLElement): Reading {
  const box = target?.getBoundingClientRect();
  if (!box || box.width === 0) return "night";
  let day = 0;
  let night = 0;
  let video = 0;
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 3; j++) {
      const tone = toneAtPoint(box.left + (box.width * (i + 0.5)) / 5, box.top + (box.height * (j + 0.5)) / 3, header);
      if (tone === "day") day++;
      else if (tone === "night" || tone === "video") night++;
      if (tone === "video") video++;
    }
  }
  const tone: Theme = day > night ? "day" : "night";
  // The points disagree, or (past the top of the page) a video with bright passages is under
  // the element: it sits over an uneven surface and gets a local backing. At the very top the
  // hero video is dark behind the bar (measured 9.2:1), so it stays bare, as in the reference.
  const uneven = (day > 0 && night > 0) || (video > 0 && window.scrollY >= TOP_ZONE);
  return uneven ? `${tone}-mixed` : tone;
}

/**
 * Home-only night header (HS-057; direction.md sections 5 and 7): logo left, a two-line
 * menu button right that opens the full-screen night menu (HS-058), fixed and transparent
 * over every section with no backing (HS-081); the bar links hide on scroll down. It joins
 * the hero's load choreography: opacity only, from 0.001, after 1.0s, on spring A. It is
 * keyboard-reachable and clickable from the first frame. Reduced motion: at rest at once.
 * While the menu is open the header has no backing at 1024 and up (the split shows through)
 * and a solid night band below it (the light link panel starts under the band).
 * Tone (direction.md 9.0, HS-081): the logo, the links and the menu icon each take the tone
 * of what is under them (see `toneAt`); over light they are on-day, the logo in its default variant.
 * Reduced motion: the switch has no transition.
 */
export function NightHeader({ name, homeLabel, menu, nav, labels, email }: NightHeaderProps) {
  const [linksHidden, setLinksHidden] = useState(false);
  const [pastTop, setPastTop] = useState(false);
  const [iconBox, setIconBox] = useState<{ left: number; top: number; width: number; height: number } | null>(null);
  const [open, setOpen] = useState(false);
  // One tone per element: logo, links and menu icon each follow what is under them.
  const [tones, setTones] = useState<{ logo: Reading; links: Reading; icon: Reading }>({ logo: "night", links: "night", icon: "night" });
  const headerRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    // The furthest point of the current downward run; an 8px climb from it shows the links.
    let anchor = window.scrollY;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setPastTop(y > TOP_ZONE);
      if (y < TOP_ZONE) {
        setLinksHidden(false);
        anchor = y;
      } else if (y > anchor) {
        setLinksHidden(true);
        anchor = y;
      } else if (anchor - y >= SHOW_AFTER_UP) {
        setLinksHidden(false);
        anchor = y;
      }
      const header = headerRef.current;
      if (header) {
        const next = {
          logo: toneUnder(logoRef.current, header),
          links: toneUnder(navRef.current, header),
          icon: toneUnder(header.querySelector("button[aria-expanded]"), header),
        };
        const icon = header.querySelector("button[aria-expanded]")?.getBoundingClientRect();
        const box = icon && icon.width ? { left: icon.left, top: icon.top, width: icon.width, height: icon.height } : null;
        setIconBox((prev) =>
          prev && box && prev.left === box.left && prev.top === box.top && prev.width === box.width && prev.height === box.height ? prev : box,
        );
        setTones((prev) => (prev.logo === next.logo && prev.links === next.links && prev.icon === next.icon ? prev : next));
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    // Sections can change tone without a scroll (the process tabs advance on their own).
    const poll = window.setInterval(schedule, 400);
    // Recheck at once when a section changes its own fill (a tab advancing, a colour transition ending).
    const watcher = new MutationObserver(schedule);
    watcher.observe(document.body, { subtree: true, attributes: true, attributeFilter: ["class", "aria-selected", "data-state"] });
    document.addEventListener("transitionend", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(poll);
      watcher.disconnect();
      document.removeEventListener("transitionend", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // The open menu follows its own rules: night tone, no theme switch.
  const day = tones.icon.startsWith("day") && !open;
  const logoDay = tones.logo.startsWith("day") && !open;
  const linksDay = tones.links.startsWith("day") && !open;

  return (
    <header
      ref={headerRef}
      className={cn(
        "fixed inset-x-0 top-0 z-50 h-[78px] transition-[background-color,color] duration-300 motion-reduce:transition-none",
        day
          ? "text-on-day [--ring-halo:var(--color-day)] [--ring:var(--color-on-day)]"
          : "text-on-night [--ring-halo:var(--color-night)] [--ring:var(--color-on-night)]",
        // HS-081 (direction.md 7b): no fill, blur or edge; only the band under the open menu below 1024.
        open && "bg-night lg:bg-transparent",
      )}
    >
      <LazyMotion features={domAnimation} strict>
        <m.div
          data-load-in=""
          initial={{ opacity: 0.001 }}
          animate={{ opacity: 1 }}
          transition={{ ...heroSpring.a, delay: 1 }}
          className="flex h-full items-center justify-between px-5 motion-reduce:!opacity-100 md:px-6 lg:px-10"
        >
          <Link
            ref={logoRef}
            href="/"
            aria-label={homeLabel}
            className={cn(
              "inline-flex min-h-11 shrink-0 items-center",
              "relative isolate",
              logoDay ? "[--ring-halo:var(--color-day)] [--ring:var(--color-on-day)]" : "[--ring-halo:var(--color-night)] [--ring:var(--color-on-night)]",
            )}
          >
            {/* Logo backing: always once the page is past the top 80px, on any surface. */}
            <span aria-hidden="true" className={backing(tones.logo, !open && pastTop)} />
            <Wordmark
              name={name}
              variant={logoDay ? "default" : "on-ink"}
              className={cn(
                logoDay ? "text-on-day" : "text-on-night",
                // At the page top (no backing) a soft night halo keeps the name readable over the video.
                !pastTop && !logoDay && "[filter:drop-shadow(0_0_10px_color-mix(in_srgb,var(--color-night)_60%,transparent))]",
              )}
            />
          </Link>
          {/* HS-076 (direction.md 7a): the links start on the 50% line, 32 apart; 1024 and up only.
              With the menu open they fade out over 200ms and are inert. */}
          <nav
            ref={navRef}
            aria-label={nav.label}
            inert={open}
            className={cn(
              "absolute top-[17px] left-1/2 isolate hidden transition-[opacity,translate] duration-200 lg:block",
              linksDay ? "[--ring-halo:var(--color-day)] [--ring:var(--color-on-day)]" : "[--ring-halo:var(--color-night)] [--ring:var(--color-on-night)]",
              open && "opacity-0",
              // Hidden on scroll down; keyboard focus inside brings the row back. Reduced motion: no travel.
              linksHidden &&
                !open &&
                "pointer-events-none -translate-y-2 opacity-0 focus-within:pointer-events-auto focus-within:translate-y-0 focus-within:opacity-100 motion-reduce:translate-y-0",
            )}
          >
            {/* Links backing: always once the page is past the top 80px, on any surface. */}
            <span aria-hidden="true" className={backing(tones.links, !open && pastTop)} />
            <ul className="flex gap-7">
              {nav.links.map((link) => (
                <li key={link.href}>
                  <BarLink link={link} day={linksDay} />
                </li>
              ))}
            </ul>
          </nav>
          {/* Menu icon backing (the icon lives in NightMenu): same rule as the logo, at the icon's box. */}
          {iconBox ? (
            <span
              aria-hidden="true"
              style={{ left: iconBox.left - 16, top: iconBox.top - 8, width: iconBox.width + 32, height: iconBox.height + 16 }}
              className={cn(backing(tones.icon, !open && pastTop), "z-auto")}
            />
          ) : null}
          <NightMenu open={open} onOpenChange={setOpen} brand={name} content={menu} labels={labels} email={email} />
        </m.div>
      </LazyMotion>
    </header>
  );
}

/**
 * One bar link (direction.md 7a): Manrope 15/20 weight 500, a 44px hit box (12px above and
 * below). Rest on-night-2 (on-day-2 over day); hover, keyboard focus and the current page
 * on-night (on-day) with a 1px underline 3px below the baseline, drawn from the left on the
 * hover spring. Reduced motion: the underline appears without travel.
 */
function BarLink({ link, day }: { link: NavLink; day: boolean }) {
  const pathname = usePathname();
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(false);
  const current = isCurrentPath(pathname, link.href);
  const lit = active || current;

  return (
    <Link
      href={link.href}
      aria-current={current ? "page" : undefined}
      onPointerEnter={() => setActive(true)}
      onPointerLeave={() => setActive(false)}
      onFocus={(event) => setActive(event.currentTarget.matches(":focus-visible"))}
      onBlur={() => setActive(false)}
      className={cn(
        "block py-3 text-[0.9375rem]/5 font-medium tracking-[-0.01em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-offset-4 motion-reduce:transition-none",
        day ? (lit ? "text-on-day" : "text-on-day-2") : lit ? "text-on-night" : "text-on-night-2",
      )}
    >
      <span className="relative block">
        {link.label}
        <m.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: lit ? 1 : 0 }}
          transition={reduce ? { duration: 0 } : heroSpring.hover}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-current"
        />
      </span>
    </Link>
  );
}
