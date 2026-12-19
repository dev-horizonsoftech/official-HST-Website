"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { WallEntry } from "@/lib/clients";
import { PauseControl, useHeroMotion } from "../NightHeroMotion";

/** One loop of a row (one set's width) takes this long. */
const LOOP_MS = 40_000;
/** Sets per row: the real one and three copies, enough to cover 1905 with short lists. */
const SETS = 4;

type ClientMarqueeProps = {
  rows: readonly (readonly WallEntry[])[];
  listLabel: string;
  unconfirmedLabel: string;
  pause: { pause: string; play: string };
};

const itemClass =
  "group/mark relative flex h-[72px] shrink-0 items-center gap-2 px-8 outline-offset-[-4px] md:h-24 md:px-12";
/** Rest: grey at 60%; hover or focus: the colour mark cross-fades in over 300ms (opacity only). */
const restClass =
  "opacity-60 transition-opacity duration-300 group-hover/mark:opacity-0 group-focus-visible/mark:opacity-0 motion-reduce:transition-none";
const liveClass =
  "absolute opacity-0 transition-opacity duration-300 group-hover/mark:opacity-100 group-focus-visible/mark:opacity-100 motion-reduce:transition-none";

function Mark({ entry, unconfirmedLabel }: { entry: WallEntry; unconfirmedLabel: string }) {
  if (entry.logo) {
    // Rest: the mark as a light silhouette (brightness-0 invert), so dark marks still read on
    // night. Hover or focus: the true colours on a light chip, cross-faded in (opacity only).
    return (
      <>
        {/* eslint-disable-next-line @next/next/no-img-element -- brand marks sized by height; sample marks are hot-linked */}
        <img src={entry.logo} alt={entry.name} className={cn("h-7 w-auto max-w-40 brightness-0 invert md:h-9", restClass)} />
        <span aria-hidden="true" className={cn("inset-x-4 inset-y-3 grid place-items-center bg-on-night md:inset-x-6 md:inset-y-4", liveClass)}>
          {/* eslint-disable-next-line @next/next/no-img-element -- the same mark in its own colours */}
          <img src={entry.logo} alt="" className="h-7 w-auto max-w-40 md:h-9" />
        </span>
      </>
    );
  }
  // Review mode: the name as a mono wordmark, tagged.
  return (
    <>
      <span className="relative inline-grid font-label text-[1.125rem]/6 tracking-[0.02em] whitespace-nowrap uppercase md:text-[1.375rem]/7">
        <span className={cn("col-start-1 row-start-1 text-on-night", restClass)}>{entry.name}</span>
        <span aria-hidden="true" className={cn("col-start-1 row-start-1 text-on-night", liveClass, "static")}>
          {entry.name}
        </span>
      </span>
      {entry.unconfirmed ? (
        <span className="font-label text-[0.625rem]/4 tracking-[0.08em] whitespace-nowrap text-on-night-2 uppercase ring-1 ring-night-line ring-inset px-1.5">
          {unconfirmedLabel}
        </span>
      ) : null}
    </>
  );
}

/**
 * One marquee row: the real list once (announced, its marks focusable so keyboard users can
 * pause and see the colour), then copies hidden from assistive tech. Web Animations on transform
 * only, one set width per 40 s, `reverse` running the other way. Reduced motion: no animation,
 * and CSS turns the row into a wrapping static grid without the copies.
 */
function Row({
  entries,
  reverse,
  stopped,
  label,
  unconfirmedLabel,
}: {
  entries: readonly WallEntry[];
  reverse: boolean;
  stopped: boolean;
  label: string;
  unconfirmedLabel: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const firstSet = useRef<HTMLUListElement>(null);
  const run = useRef<Animation | null>(null);
  const stoppedRef = useRef(stopped);
  const [loop, setLoop] = useState(0);
  const { still } = useHeroMotion();

  useEffect(() => {
    const list = firstSet.current;
    if (!list) return;
    const measure = () => setLoop(list.getBoundingClientRect().width);
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el || still || loop <= 0) return;
    const from = reverse ? -loop : 0;
    const animation = el.animate(
      [{ transform: `translateX(${from}px)` }, { transform: `translateX(${from === 0 ? -loop : 0}px)` }],
      { duration: LOOP_MS, iterations: Infinity, easing: "linear" },
    );
    if (stoppedRef.current) animation.pause();
    run.current = animation;
    return () => {
      animation.cancel();
      run.current = null;
    };
  }, [still, loop, reverse]);

  useEffect(() => {
    stoppedRef.current = stopped;
    if (stopped) run.current?.pause();
    else run.current?.play();
  }, [stopped]);

  const setClass = "flex shrink-0 motion-reduce:flex-wrap";
  return (
    <div ref={track} className="flex w-max motion-reduce:w-auto">
      <ul ref={firstSet} aria-label={label} className={setClass}>
        {entries.map((entry) => (
          <li key={entry.name} tabIndex={0} className={itemClass}>
            <Mark entry={entry} unconfirmedLabel={unconfirmedLabel} />
          </li>
        ))}
      </ul>
      {Array.from({ length: SETS - 1 }, (_, set) => (
        <div key={set} aria-hidden="true" className={cn(setClass, "motion-reduce:hidden")}>
          {entries.map((entry) => (
            <span key={entry.name} className={itemClass}>
              <Mark entry={entry} unconfirmedLabel={unconfirmedLabel} />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * The client wall's moving rows (sponsor 2026-12-19, "look like live"): two rows in opposite
 * directions, faded at both edges, paused on hover, on focus within and by the shared pause
 * control (the hero's, persisted for the session). Reduced motion: a static grid.
 */
export function ClientMarquee({ rows, listLabel, unconfirmedLabel, pause }: ClientMarqueeProps) {
  const { paused } = useHeroMotion();
  const [hover, setHover] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const stopped = paused || hover || focusWithin;

  return (
    <div>
      <div className="flex justify-end px-5 md:px-6 lg:px-10">
        <PauseControl labels={pause} />
      </div>
      <div
        className="mt-6 flex flex-col border-y border-night-hairline [mask-image:linear-gradient(to_right,transparent,black_80px,black_calc(100%-80px),transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_80px,black_calc(100%-80px),transparent)] motion-reduce:[mask-image:none] motion-reduce:[-webkit-mask-image:none]"
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => setHover(false)}
        onFocus={() => setFocusWithin(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocusWithin(false);
        }}
      >
        {rows.map((entries, index) => (
          <div key={index} className={cn("overflow-hidden", index > 0 && "border-t border-night-hairline")}>
            <Row
              entries={entries}
              reverse={index % 2 === 1}
              stopped={stopped}
              label={rows.length > 1 ? `${listLabel} ${index + 1}` : listLabel}
              unconfirmedLabel={unconfirmedLabel}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
