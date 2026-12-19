"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";
import { cn } from "@/lib/utils";
import { m, type Variants } from "motion/react";
import { fadeSpring } from "@/lib/motion";
import { HeadIn, useStill } from "./NightMotion";

export type ProcessStep = { title: string; body: string };

/** Segments fade 0 / 0.1 / 0.2 / 0.3 s after the bar enters (motion-audit.md section 2). */
const segmentFade: Variants = {
  hidden: { opacity: 0.001 },
  shown: (index: number) => ({
    opacity: 1,
    transition: { ...fadeSpring, delay: index * 0.1 },
  }),
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Measured: the bar advances by itself every 7.0 s and wraps. */
const ADVANCE_MS = 7000;

/** Without JS every step panel shows, so all of the process is readable. */
const NO_SCRIPT_PANELS =
  "[data-process-panel][hidden]{display:block!important}";

type ProcessTabsProps = {
  steps: readonly ProcessStep[];
  /** Accessible name of the tab list. */
  label: string;
  /** "Step {n} of {total}", over the big step number in each panel. */
  stepOf: string;
  /** Square chip under each step's text; the chip row is absent without it. */
  chip?: string;
};

/**
 * Block C's segment tab bar and panel (body-spec.md C). Four segments across the full width,
 * 68 high; the active one fills white with a night label, the fill fading in 0.2 s (linear)
 * while the panel swaps. ARIA tabs with arrows, Home and End (automatic activation).
 *
 * Auto-advance every 7 s, only while on screen, and never on hover, with focus inside, after
 * any manual selection, or under reduced motion. Phone: the bar scrolls sideways (snap), each
 * segment at least 160 wide, still a real tab list for touch and keyboard.
 */
export function ProcessTabs({ steps, label, stepOf, chip }: ProcessTabsProps) {
  const base = useId();
  const [active, setActive] = useState(0);
  const [hover, setHover] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [manual, setManual] = useState(false);
  const [inView, setInView] = useState(false);
  const still = useStill();
  const root = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const running =
    !hover && !focusWithin && !manual && !still && inView && steps.length > 1;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(Boolean(entry?.isIntersecting)),
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(
      () => setActive((current) => (current + 1) % steps.length),
      ADVANCE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [running, active, steps.length]);

  // Keep the selected segment visible in the phone's scrolling bar, without moving the page.
  useEffect(() => {
    const tab = tabRefs.current[active];
    const bar = tab?.parentElement;
    if (!tab || !bar || bar.scrollWidth <= bar.clientWidth) return;
    bar.scrollTo({
      left: tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2,
      behavior: still ? "auto" : "smooth",
    });
  }, [active, still]);

  function choose(index: number) {
    setManual(true);
    setActive(index);
  }

  function onKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = steps.length - 1;
    const next =
      event.key === "ArrowRight"
        ? index === last
          ? 0
          : index + 1
        : event.key === "ArrowLeft"
          ? index === 0
            ? last
            : index - 1
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (next === null) return;
    event.preventDefault();
    choose(next);
    tabRefs.current[next]?.focus();
  }

  function onBlur(event: FocusEvent<HTMLDivElement>) {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null))
      setFocusWithin(false);
  }

  return (
    <div
      ref={root}
      onPointerEnter={(event) =>
        event.pointerType === "mouse" ? setHover(true) : undefined
      }
      onPointerLeave={() => setHover(false)}
      onFocus={() => setFocusWithin(true)}
      onBlur={onBlur}
    >
      <noscript>
        <style>{NO_SCRIPT_PANELS}</style>
      </noscript>
      {/* One in-view trigger on the bar: on phone the later segments sit off screen in the
          sideways-scrolling bar, so their own triggers would never fire (HS-073 fix). */}
      <m.div
        role="tablist"
        aria-label={label}
        initial="hidden"
        whileInView="shown"
        viewport={{ once: true, amount: "some" }}
        className="flex snap-x snap-mandatory overflow-x-auto border-y border-night-hairline [scrollbar-width:none] lg:grid lg:grid-cols-4 lg:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {steps.map((step, index) => {
          const selected = index === active;
          return (
            <m.button
              key={step.title}
              data-load-in=""
              custom={index}
              variants={segmentFade}
              ref={(el) => {
                tabRefs.current[index] = el;
              }}
              type="button"
              role="tab"
              id={`${base}-tab-${index}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${index}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => choose(index)}
              onKeyDown={(event) => onKeyDown(event, index)}
              className={cn(
                "flex h-[68px] min-w-40 motion-reduce:!opacity-100 flex-1 shrink-0 snap-start items-center justify-center gap-3 px-5 text-base/[1.7] font-light uppercase transition-[background-color,color] duration-200 ease-linear focus-visible:-outline-offset-4",
                selected
                  ? "bg-on-night text-night"
                  : "text-on-night/85 hover:text-on-night",
              )}
            >
              <span
                aria-hidden="true"
                className="font-label text-[0.8125rem]/[1.0563rem] tracking-[0.26px]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              {step.title}
            </m.button>
          );
        })}
      </m.div>

      <HeadIn>
        {steps.map((step, index) => (
          <div
            key={step.title}
            data-process-panel=""
            role="tabpanel"
            id={`${base}-panel-${index}`}
            aria-labelledby={`${base}-tab-${index}`}
            hidden={index !== active}
            className="px-5 pt-14 md:px-6 lg:grid lg:min-h-[420px] lg:grid-cols-2 lg:px-0 lg:pt-[106px]"
          >
            <div className="lg:pl-10">
              <p className="font-label text-[0.8125rem]/[1.0563rem] tracking-[0.26px] text-on-night uppercase">
                {stepOf
                  .replace("{n}", pad(index + 1))
                  .replace("{total}", pad(steps.length))}
              </p>
              <p
                aria-hidden="true"
                className="mt-5 font-sans text-[4rem]/[4rem] font-normal tracking-[-0.03em] text-on-night lg:text-[6.25rem]/[6.25rem]"
              >
                {pad(index + 1)}
              </p>
            </div>
            <div className="mt-10 lg:mt-0 lg:pr-10 lg:pl-10">
              <h3 className="font-label text-[0.8125rem]/[1.0563rem] font-light tracking-[0.26px] text-on-night uppercase">
                {step.title}
              </h3>
              <p className="mt-6 max-w-[600px] font-normal text-[1.75rem]/[2.125rem] tracking-[-0.03em] md:text-[2.5rem]/[2.875rem]">
                {step.body}
              </p>
              {chip ? (
              <div className="mt-12 flex items-center lg:mt-16">
                <span
                  aria-hidden="true"
                  className="grid size-[30px] place-items-center rounded-full ring-1 ring-night-line ring-inset"
                >
                  <svg
                    viewBox="0 0 12 12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    className="size-3"
                  >
                    <path d="M2.5 6.2l2.3 2.3 4.7-4.9" />
                  </svg>
                </span>
                <span
                  aria-hidden="true"
                  className="h-px w-[30px] bg-night-line"
                />
                <span className="inline-flex min-h-[31px] items-center px-3.5 py-1 font-label text-[0.6875rem]/4 tracking-[0.08em] text-on-night-2 uppercase ring-1 ring-night-line ring-inset">
                  {chip}
                </span>
              </div>
              ) : null}
            </div>
          </div>
        ))}
      </HeadIn>
    </div>
  );
}
