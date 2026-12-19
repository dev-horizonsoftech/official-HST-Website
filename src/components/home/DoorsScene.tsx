"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState, type FocusEvent, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import type { TwoTone } from "@/content/home";
import type { Link as LinkItem } from "@/content/types";
import { Wordmark } from "@/components/layout/Wordmark";
import { cn } from "@/lib/utils";

export type DoorCard = {
  label: string;
  heading: string;
  body: string;
  links: LinkItem[];
};

type DoorsSceneProps = {
  id: string;
  heading: TwoTone;
  brand: string;
  employer: DoorCard;
  seeker: DoorCard;
};

/*
 * Reference A, section 1d (measured live at 1440x900, kora-motion-and-flow.md 3.5):
 * - an opaque off-white section slides over the pinned hero; inside it a 100vh stage
 *   is sticky in a 3.5-viewport track (3,150px at 900 tall);
 * - from 0.51 to 0.18 viewports before the track top the heading settles in
 *   (opacity 0 to 1, scale 1.1 to 1, y -300 to 0px, spring-smoothed);
 * - over the first pinned viewport the two heading lines fly apart (x +-2000px at
 *   1440 wide, rotateY +-60deg in a 1200px perspective, scale 1 to 1.5, opacity 1 to 0)
 *   while the card stage fades in and scales 0.7 to 1;
 * - 1.55 viewports in, the state swaps: the first card slides 260px left and dims,
 *   the second, waiting behind at 0.8 scale, slides 260px right and scales to 1.
 * The scene runs only at 1024px and up, with JS and without reduced motion. The
 * server HTML is the static final layout (heading above, both cards side by side),
 * which is also the mobile layout, as in the reference.
 */
const SWAP_AT = 1400 / 900;
const SHIFT = 260;

function useSceneEnabled(): boolean {
  const reduce = useReducedMotion();
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 1024px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return wide && !reduce;
}

export function DoorsScene({ id, heading, brand, employer, seeker }: DoorsSceneProps) {
  const scene = useSceneEnabled();
  return (
    <section
      aria-labelledby={`${id}-heading`}
      className="relative z-10 overflow-x-clip bg-page py-15"
      data-scene={scene ? "on" : "off"}
    >
      {scene ? (
        <Scene id={id} heading={heading} brand={brand} employer={employer} seeker={seeker} />
      ) : (
        <div className="mx-auto flex max-w-page flex-col items-center gap-15 px-gutter lg:gap-20 lg:py-15">
          <Heading id={id} heading={heading} />
          <div className="flex w-full flex-col items-center gap-5 lg:flex-row lg:justify-center">
            <Card tone="cream" brand={brand} card={employer} />
            <Card tone="green" brand={brand} card={seeker} />
          </div>
        </div>
      )}
    </section>
  );
}

function Heading({
  id,
  heading,
  lineOne,
  lineTwo,
}: {
  id: string;
  heading: TwoTone;
  lineOne?: Record<string, MotionValue<number>>;
  lineTwo?: Record<string, MotionValue<number>>;
}) {
  return (
    <h2 id={`${id}-heading`} className="text-center text-h2 text-ink [perspective:1200px]">
      <motion.span className="block will-change-transform" style={lineOne}>
        {heading.lead}
      </motion.span>
      {heading.rest ? (
        <motion.span className="block text-grey will-change-transform" style={lineTwo}>
          {heading.rest}
        </motion.span>
      ) : null}
    </h2>
  );
}

function Scene({ id, heading, brand, employer, seeker }: DoorsSceneProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [metrics, setMetrics] = useState({ top: 0, h: 900, w: 1440 });
  const { scrollY } = useScroll();

  const measure = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    setMetrics({ top: el.getBoundingClientRect().top + window.scrollY, h: window.innerHeight, w: window.innerWidth });
  }, []);

  useLayoutEffect(() => {
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(document.body);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  const { top, h, w } = metrics;
  /** Scroll past the track top, in viewports. */
  const t = useTransform(scrollY, (y) => (y - top) / h);

  // Heading enter: -0.511 to -0.178 viewports, spring-smoothed.
  const enterRaw = useTransform(t, [-0.511, -0.178], [0, 1], { clamp: true });
  const enter = useSpring(enterRaw, { stiffness: 120, damping: 24, mass: 1 });
  const headingOpacity = enter;
  const headingScale = useTransform(enter, [0, 1], [1.1, 1]);
  const headingY = useTransform(enter, [0, 1], [(-300 * h) / 900, 0]);

  // First pinned viewport: lines split, stage arrives.
  const p = useTransform(t, [0, 1], [0, 1], { clamp: true });
  const spread = (2000 * w) / 1440;
  const lineOpacity = useTransform(p, (v) => 1 - v);
  const lineScale = useTransform(p, (v) => 1 + 0.5 * v);
  const lineOneX = useTransform(p, (v) => -spread * v);
  const lineTwoX = useTransform(p, (v) => spread * v);
  const lineOneRotate = useTransform(p, (v) => -60 * v);
  const lineTwoRotate = useTransform(p, (v) => 60 * v);
  const stageOpacity = p;
  const stageScale = useTransform(p, (v) => 0.7 + 0.3 * v);

  // State swap at 1.55 viewports; a focused link in the second card forces it.
  const [swapped, setSwapped] = useState(false);
  const focusSwap = useMotionValue(0);
  useEffect(() => {
    return t.on("change", (v) => setSwapped(v >= SWAP_AT || focusSwap.get() === 1));
  }, [t, focusSwap]);

  // Keyboard: bring the stage (and, for the second card, the swapped state) into view.
  function onFocusCapture(event: FocusEvent<HTMLDivElement>) {
    const inSecond = (event.target as HTMLElement).closest("[data-door='green']") !== null;
    const target = inSecond ? SWAP_AT + 0.05 : 1;
    if (t.get() < target) window.scrollTo({ top: top + target * h, behavior: "instant" });
    if (inSecond) {
      focusSwap.set(1);
      setSwapped(true);
    }
  }
  function onBlurCapture(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) focusSwap.set(0);
  }

  const spring = { type: "spring", duration: 0.6, bounce: 0.15 } as const;

  return (
    <div ref={trackRef} className="relative h-[350vh] px-gutter">
      <div className="sticky top-0 h-screen" onFocusCapture={onFocusCapture} onBlurCapture={onBlurCapture}>
        <motion.div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2"
          style={{ opacity: headingOpacity, scale: headingScale, y: headingY }}
        >
          <Heading
            id={id}
            heading={heading}
            lineOne={{ x: lineOneX, rotateY: lineOneRotate, scale: lineScale, opacity: lineOpacity }}
            lineTwo={{ x: lineTwoX, rotateY: lineTwoRotate, scale: lineScale, opacity: lineOpacity }}
          />
        </motion.div>

        <motion.div className="absolute inset-0" style={{ opacity: stageOpacity, scale: stageScale }}>
          <motion.div
            className="absolute top-1/2 left-1/2 z-0 -mt-81.25 -ml-62.5"
            initial={false}
            animate={{ x: swapped ? SHIFT : 0, scale: swapped ? 1 : 0.8 }}
            transition={spring}
          >
            <Card tone="green" brand={brand} card={seeker} />
          </motion.div>
          <motion.div
            className="absolute top-1/2 left-1/2 z-10 -mt-81.25 -ml-62.5"
            initial={false}
            animate={{ x: swapped ? -SHIFT : 0 }}
            transition={spring}
          >
            <Card tone="cream" brand={brand} card={employer} dimmed={swapped} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

function Card({ tone, brand, card, dimmed = false }: { tone: "cream" | "green"; brand: string; card: DoorCard; dimmed?: boolean }) {
  const green = tone === "green";
  return (
    <article
      data-door={tone}
      className={cn(
        "flex w-full max-w-125 flex-col justify-between gap-12.5 overflow-clip rounded-panel p-7.5 text-ink md:p-12.5 lg:h-162.5 lg:w-125",
        green ? "bg-green" : "bg-cream",
      )}
    >
      <Dim dimmed={dimmed}>
        <p className={cn("text-small", green ? "text-ink/70" : "text-grey")}>{card.label}</p>
        <Wordmark name={brand} variant={green ? "on-green" : "default"} className="mt-1" />
        <h3 className="mt-7.5 text-heading-lg">{card.heading}</h3>
        <p className={cn("mt-5 max-w-90 text-body", green ? "text-ink/80" : "text-grey")}>{card.body}</p>
      </Dim>
      <Dim dimmed={dimmed}>
        <ul className="flex flex-col gap-5.5">
          {card.links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="group/door inline-flex min-h-6 items-center gap-2.5 rounded-full text-body text-ink underline-offset-4 hover:underline"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "grid size-6.25 shrink-0 place-items-center rounded-full transition-transform duration-(--dur-base) ease-snap motion-safe:group-hover/door:scale-110",
                    green ? "bg-cream text-ink" : "bg-ink text-cream",
                  )}
                >
                  <ArrowUpRight className="size-3.5" strokeWidth={2.25} />
                </span>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </Dim>
    </article>
  );
}

/** The reference dims the first card's content to 50%; ours stops at 70% so the links keep 4.5:1. */
function Dim({ dimmed, children }: { dimmed: boolean; children: ReactNode }) {
  return (
    <motion.div initial={false} animate={{ opacity: dimmed ? 0.7 : 1 }} transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
      {children}
    </motion.div>
  );
}
