"use client";

import Link from "next/link";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { domAnimation, LazyMotion, m, MotionConfig } from "motion/react";
import { heroSpring } from "@/lib/motion";
import { cn } from "@/lib/utils";

/*
 * Client leaves of the Home night hero (HS-057). Every value is from
 * hero-motion-spec.md and docs/design/v3/direction.md sections 4 to 8.
 * Transform and opacity only. Reduced motion: no load choreography, the
 * video rests on its first frame, the strip is still, the doors do not travel.
 */

const PAUSE_KEY = "hs-hero-motion-paused";

type MotionState = {
  paused: boolean;
  setPaused: (paused: boolean) => void;
  still: boolean;
};

const HeroMotionContext = createContext<MotionState>({
  paused: false,
  setPaused: () => {},
  still: false,
});

/* The pause choice, kept in sessionStorage so it persists for the session. */
const pauseListeners = new Set<() => void>();
function subscribePause(listener: () => void) {
  pauseListeners.add(listener);
  return () => {
    pauseListeners.delete(listener);
  };
}
const readPause = () => window.sessionStorage.getItem(PAUSE_KEY) === "1";
function writePause(value: boolean) {
  window.sessionStorage.setItem(PAUSE_KEY, value ? "1" : "0");
  pauseListeners.forEach((listener) => listener());
}

/* prefers-reduced-motion, read on the client only (the server renders with motion). */
const REDUCE = "(prefers-reduced-motion: reduce)";
function subscribeReduce(listener: () => void) {
  const query = window.matchMedia(REDUCE);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}
const readReduce = () => window.matchMedia(REDUCE).matches;
const serverFalse = () => false;

/** The shared motion state (reduced motion, the session-wide pause) for other moving blocks. */
export function useHeroMotion(): MotionState {
  return useContext(HeroMotionContext);
}

/** Holds the one pause state for the video and the strip; the choice persists for the session. */
export function HeroMotionProvider({ children }: { children: ReactNode }) {
  // Server snapshots are false, so the server markup and the hydrating render agree.
  const still = useSyncExternalStore(subscribeReduce, readReduce, serverFalse);
  const paused = useSyncExternalStore(subscribePause, readPause, serverFalse);
  const setPaused = writePause;

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <HeroMotionContext.Provider value={{ paused, setPaused, still }}>
          {children}
        </HeroMotionContext.Provider>
      </MotionConfig>
    </LazyMotion>
  );
}

type LoadInProps = {
  children: ReactNode;
  /** Start offset in px (spec section 3). */
  y?: number;
  x?: number;
  delay?: number;
  /** "door": spring bounce 0.2, duration 0.6; otherwise spring A (400/65/1). */
  spring?: "a" | "door";
  className?: string;
};

/**
 * One row of the load table: from opacity 0.001 (still counts as painted) and the offset,
 * to rest. Reduced motion renders at rest from the first paint (the classes win over the
 * inline start style), and the noscript rule in NightHero does the same without JS.
 */
export function LoadIn({
  children,
  y = 0,
  x = 0,
  delay = 0,
  spring = "a",
  className,
}: LoadInProps) {
  return (
    <m.div
      data-load-in=""
      initial={{ opacity: 0.001, x, y }}
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{ ...heroSpring[spring], delay }}
      className={cn(
        "motion-reduce:!transform-none motion-reduce:!opacity-100",
        className,
      )}
    >
      {children}
    </m.div>
  );
}

/** The background video: muted, looped, inline; paused with the control or under reduced motion. */
export function HeroVideo({ src }: { src: string }) {
  const { paused, still } = useContext(HeroMotionContext);
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    // React sets `muted` as a property only; set it before play so autoplay is allowed.
    video.muted = true;
    if (still) {
      video.pause();
      video.currentTime = 0;
    } else if (paused) {
      video.pause();
    } else {
      video.play().catch(() => {});
    }
  }, [paused, still]);

  return (
    <video
      ref={ref}
      src={src}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
      tabIndex={-1}
      className="block size-full bg-night object-cover object-center"
    />
  );
}

/** Sets in the track: the moving set plus enough repeats to cover the 360px window. */
const SETS = 3;
/** Spec section 4: 25 px per second. */
const SPEED = 25;

/**
 * The moving strip: the engagement-model names as wordmarks, left at 25 px/s, looping
 * seamlessly by moving exactly one set width plus one gap. The width is measured, and
 * re-measured when fonts load or the layout changes (ResizeObserver on the first set).
 * The first set is the real list; the repeats are hidden from assistive tech. Web
 * Animations, transform only, so pause and play are exact.
 */
export function MovingStrip({
  names,
  label,
}: {
  names: readonly string[];
  label: string;
}) {
  const { paused, still } = useContext(HeroMotionContext);
  const track = useRef<HTMLDivElement>(null);
  const firstSet = useRef<HTMLUListElement>(null);
  const animation = useRef<Animation | null>(null);
  const pausedRef = useRef(paused);
  const [loop, setLoop] = useState(0);

  useEffect(() => {
    const list = firstSet.current;
    const row = track.current;
    if (!list || !row) return;
    const measure = () =>
      setLoop(
        list.getBoundingClientRect().width +
          parseFloat(getComputedStyle(row).columnGap || "0"),
      );
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    document.fonts.ready.then(measure).catch(() => {});
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el || still || loop <= 0) return;
    const run = el.animate(
      [{ transform: "translateX(0)" }, { transform: `translateX(-${loop}px)` }],
      {
        duration: (loop / SPEED) * 1000,
        iterations: Infinity,
        easing: "linear",
      },
    );
    if (pausedRef.current) run.pause();
    animation.current = run;
    return () => {
      run.cancel();
      animation.current = null;
    };
  }, [still, loop]);

  useEffect(() => {
    pausedRef.current = paused;
    const run = animation.current;
    if (!run) return;
    if (paused) run.pause();
    else run.play();
  }, [paused, still]);

  // hs-cdo 2026-12-14: each name is a wordmark, Manrope 500, sentence case as written.
  const item =
    "flex h-[51px] shrink-0 items-center text-[1.125rem]/[1.375rem] font-medium tracking-[-0.02em] whitespace-nowrap text-on-night md:text-[1.25rem]/6";
  const row = "flex shrink-0 gap-10 md:gap-12";

  return (
    <div className="h-[51px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_40px,black_calc(100%-40px),transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_40px,black_calc(100%-40px),transparent)]">
      <div ref={track} className={cn("h-full w-max", row)}>
        <ul ref={firstSet} aria-label={label} className={row}>
          {names.map((name) => (
            <li key={name} className={item}>
              {name}
            </li>
          ))}
        </ul>
        {Array.from({ length: SETS - 1 }, (_, set) => (
          <div key={set} aria-hidden="true" className={row}>
            {names.map((name) => (
              <span key={name} className={item}>
                {name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/** The one control for the video and the strip: a 40 x 40 square, a real toggle button. */
export function PauseControl({
  labels,
}: {
  labels: { pause: string; play: string };
}) {
  const { paused, setPaused, still } = useContext(HeroMotionContext);
  const stopped = paused || still;
  return (
    <button
      type="button"
      aria-pressed={stopped}
      aria-label={stopped ? labels.play : labels.pause}
      onClick={() => setPaused(!paused)}
      disabled={still}
      className="grid size-10 place-items-center bg-night-3 text-on-night ring-1 ring-night-line ring-inset transition-colors duration-300 hover:ring-on-night focus-visible:outline-offset-3 disabled:opacity-60"
    >
      {stopped ? (
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="size-3 fill-current"
        >
          <path d="M3 1.5v9l7.5-4.5z" />
        </svg>
      ) : (
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="size-3 fill-current"
        >
          <path d="M2.5 1.5h2.5v9H2.5zM7 1.5h2.5v9H7z" />
        </svg>
      )}
    </button>
  );
}

/** Our own north-east arrow, 16px, stroke 1.5 (direction.md section 4). */
export function DoorArrow({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={cn("size-4", className)}
    >
      <path d="M3 13L13 3M5.5 3H13v7.5" />
    </svg>
  );
}

/* Frame 1 of the reference's pixel double chevron (motion-audit.md section 3): rows of a 14-column
   loop on 3px cells, seen through a 10-column window. Columns 10 to 13 are the gap. */
const CHEVRON_ROWS = [
  [1, 2, 5, 6],
  [2, 3, 6, 7],
  [3, 4, 7, 8],
  [2, 3, 6, 7],
  [1, 2, 5, 6],
];
const CHEVRON_CELLS = CHEVRON_ROWS.flatMap((cols, row) =>
  cols.flatMap((col) => [col, col + 14].map((c) => [c, row] as const)),
);
const CHEVRON_FRAMES = 14;
const CHEVRON_FRAME_MS = 200;

/**
 * The door icon: the pixel double chevron marching right one 3px cell every 200 ms (a 2.8 s
 * loop), on Web Animations with `steps(14)` (no timers). It holds frame 1 while `hold` is true
 * (hover, keyboard focus) and under reduced motion, pauses off screen, and starts at a phase
 * derived from `seed` so buttons are not in step. Colour from currentColor.
 */
export function PixelChevron({ hold, seed }: { hold: boolean; seed: string }) {
  // `paused` is the hero's pause control (one session-wide store shared by every provider), WCAG 2.2.2.
  const { still, paused } = useContext(HeroMotionContext);
  const track = useRef<SVGSVGElement>(null);
  const run = useRef<Animation | null>(null);
  const visible = useRef(false);
  const holdRef = useRef(hold);

  useEffect(() => {
    const el = track.current;
    if (!el || still) return;
    const phase =
      [...seed].reduce((sum, ch) => sum + ch.charCodeAt(0), 0) % CHEVRON_FRAMES;
    const animation = el.animate(
      [{ transform: "translateX(-42px)" }, { transform: "translateX(0px)" }],
      {
        duration: CHEVRON_FRAMES * CHEVRON_FRAME_MS,
        iterations: Infinity,
        easing: `steps(${CHEVRON_FRAMES}, end)`,
      },
    );
    animation.currentTime = phase * CHEVRON_FRAME_MS;
    animation.pause();
    run.current = animation;
    const observer = new IntersectionObserver(([entry]) => {
      visible.current = Boolean(entry?.isIntersecting);
      if (visible.current && !holdRef.current) animation.play();
      else animation.pause();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      animation.cancel();
      run.current = null;
    };
  }, [still, seed]);

  useEffect(() => {
    holdRef.current = hold || paused;
    const animation = run.current;
    if (!animation) return;
    if (hold) {
      animation.pause();
      animation.currentTime = 0;
    } else if (paused) {
      animation.pause();
    } else if (visible.current) {
      animation.play();
    }
  }, [hold, paused]);

  return (
    <span
      aria-hidden="true"
      className="block h-[15px] w-[30px] overflow-hidden"
    >
      <svg
        ref={track}
        viewBox="0 0 84 15"
        className="block h-[15px] w-[84px] fill-current"
        style={{ transform: "translateX(-42px)" }}
      >
        {CHEVRON_CELLS.map(([col, row]) => (
          <rect
            key={`${col}-${row}`}
            x={col * 3}
            y={row * 3}
            width="3"
            height="3"
          />
        ))}
      </svg>
    </span>
  );
}

/**
 * A door: a square filled button with a 40 x 36 icon block inset 2px holding the marching pixel
 * chevron. Night: on hover and keyboard focus the fill drops to an outline, the block travels to
 * the other end and the label shifts 42px the other way, on the measured spring. Day (the dark
 * button on a light ground, motion-audit.md section 3): the light block grows to the full inner
 * width, the icon rides to the right end and the label moves 32px left and turns dark. `mirrored`
 * starts the block on the right. Reduced motion: colours swap, nothing travels, the icon holds.
 */
/** Longest night door label that fits a half-width phone door at 375. */
const DOOR_PHONE_MAX_CHARS = 17;
/** Below md a row holding a long night door wraps; the doors in it go full width (class on the door). */
const DOOR_STACK_RULE =
  "@media (width < 48rem){:has(>[data-door-long]){flex-wrap:wrap}}";

export function DoorButton({
  href,
  label,
  mirrored = false,
  tone = "night",
}: {
  href: string;
  label: string;
  mirrored?: boolean;
  tone?: "night" | "day";
}) {
  const { still } = useContext(HeroMotionContext);
  const [active, setActive] = useState(false);
  const [travel, setTravel] = useState(156);
  const ref = useRef<HTMLAnchorElement>(null);

  const [grow, setGrow] = useState(166 / 40);

  const on = () => {
    if (ref.current) {
      setTravel(ref.current.offsetWidth - 44);
      setGrow((ref.current.offsetWidth - 4) / 40);
    }
    setActive(true);
  };
  const off = () => setActive(false);
  const moved = active && !still;
  const direction = mirrored ? -1 : 1;
  // Phone night doors are half width in pairs; a label longer than 17 characters does not fit
  // one at 375 ("Discuss a project" fits, "Submit your resume" does not, measured), so it marks
  // itself and its row wraps, every door in that row going full width. Decided on the server
  // from the label, so nothing shifts on hydration.
  const long = tone === "night" && label.length > DOOR_PHONE_MAX_CHARS;

  return (
    <>
      {long ? (
        <style href="hs-door-stack" precedence="medium">
          {DOOR_STACK_RULE}
        </style>
      ) : null}
      <Link
        ref={ref}
        href={href}
        onPointerEnter={on}
        onPointerLeave={off}
        onFocus={(event) =>
          event.currentTarget.matches(":focus-visible") ? on() : undefined
        }
        onBlur={off}
        data-active={active ? "" : undefined}
        data-door-long={long ? "" : undefined}
        className={cn(
          "group/door relative isolate inline-flex h-10 w-[calc((100vw-2*1.25rem-0.5rem)/2)] shrink-0 items-center overflow-hidden text-[0.875rem] tracking-[0.02em] ring-1 ring-inset [transition:background-color_350ms,color_350ms,scale_120ms] focus-visible:outline-offset-3 active:scale-98",
          tone === "night"
            ? "bg-on-night text-night ring-on-night data-active:bg-transparent data-active:text-on-night max-md:[:has(>[data-door-long])>&]:w-full md:w-auto md:min-w-50"
            : "w-auto min-w-[170px] bg-on-day text-day ring-on-day data-active:text-on-day",
        )}
      >
        {tone === "day" ? (
          <m.span
            aria-hidden="true"
            animate={{ scaleX: active ? grow : 1 }}
            transition={heroSpring.hover}
            className={cn(
              "absolute top-0.5 -z-10 h-9 w-10 bg-day",
              mirrored ? "right-0.5 origin-right" : "left-0.5 origin-left",
            )}
          />
        ) : null}
        <m.span
          aria-hidden="true"
          animate={{ x: moved ? direction * travel : 0 }}
          transition={heroSpring.hover}
          className={cn(
            "absolute top-0.5 grid h-9 w-10 place-items-center [transition:background-color_350ms,color_350ms]",
            tone === "night"
              ? "bg-night text-on-night group-data-active/door:bg-on-night group-data-active/door:text-night"
              : "text-on-day",
            mirrored ? "right-0.5" : "left-0.5",
          )}
        >
          <PixelChevron hold={active} seed={`${href}${label}${tone}`} />
        </m.span>
        <m.span
          animate={{ x: moved ? -direction * (tone === "night" ? 42 : 32) : 0 }}
          transition={heroSpring.hover}
          className={cn(
            "flex-1 text-center whitespace-nowrap",
            tone === "night"
              ? mirrored
                ? "pr-10.5"
                : "pl-10.5"
              : mirrored
                ? "pr-[60px] pl-[22px]"
                : "pr-[22px] pl-[60px]",
          )}
        >
          {/* Night from md: the visible label over an invisible copy 24 wider, so the door grows with
            a long label and keeps 12 either side, while a label that fits 200 sits exactly where it
            did. Day doors already size to their label; phone doors keep their half width. */}
          <span className="inline-grid">
            <span className="col-start-1 row-start-1">{label}</span>
            {tone === "night" ? (
              <span
                aria-hidden="true"
                className="invisible col-start-1 row-start-1 hidden pr-6 md:block"
              >
                {label}
              </span>
            ) : null}
          </span>
        </m.span>
      </Link>
    </>
  );
}
