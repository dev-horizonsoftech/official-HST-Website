import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import { HeadIn } from "./NightMotion";

type Vars = CSSProperties & Record<`--${string}`, string>;

/** Fill window of the statement on its own view timeline: from cover 12% to cover 55%. */
const FILL_START = 12;
const FILL_SPAN = 43;

/** Without JS the statement renders fully filled (the scroll fill is an enhancement). */
export const STATEMENT_NO_SCRIPT =
  "[data-night-word]{animation:none!important;opacity:1!important}";

/** The four badge subjects, in order: employers, IT professionals, skills, the match. Original line icons. */
const BADGE_ICONS = [
  <g key="building">
    <path d="M4 21V6l8-3v18M12 10h8v11M3 21h18" />
    <path d="M7.5 9.5h1M7.5 13h1M7.5 16.5h1M15.5 13.5h1M15.5 17h1" />
  </g>,
  <g key="person">
    <circle cx="12" cy="8" r="3.5" />
    <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
  </g>,
  <path key="code" d="M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5M13.5 5.5l-3 13" />,
  <g key="match">
    <circle cx="9" cy="12" r="5" />
    <circle cx="15" cy="12" r="5" />
  </g>,
];

/**
 * The reference's badge row over the statement (round3/blockA): four overlapping 54px circles
 * (44 on phone), night fill, a 1px night-line ring and a soft shadow to the left, each later one
 * above the earlier, a 24px line icon centred. Decorative.
 */
function StatementBadges() {
  return (
    <div aria-hidden="true" className="flex lg:-ml-[6px]">
      {BADGE_ICONS.map((icon, i) => (
        <span
          key={i}
          className={cn(
            "relative grid size-11 shrink-0 place-items-center rounded-full bg-night text-on-night ring-1 ring-night-line ring-inset shadow-[-7px_0_5px_1px_color-mix(in_srgb,var(--color-night)_12%,transparent)] md:size-[54px]",
            i > 0 && "-ml-3 md:-ml-[15px]",
          )}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            focusable="false"
            className="size-5 md:size-6"
          >
            {icon}
          </svg>
        </span>
      ))}
    </div>
  );
}

export type StatementProps = {
  /** id of the h2, so the section can be labelled by it. */
  id: string;
  /** The statement sentence (h2), filled letter by letter on scroll. */
  text: string;
  /** Optional sub-line under the statement. */
  line?: string;
  /** The decorative badge row over the statement (Home's). */
  badges?: boolean;
  className?: string;
};

/**
 * The statement head (night; split out of Home block A): the h2 at x = 390, 45/51, 660 wide,
 * its letters filling from grey to white on a CSS scroll-driven animation (the real sentence
 * once for assistive tech; full white under reduced motion or without scroll timelines), then
 * the sub-line. Night surfaces only. The caller's section renders `STATEMENT_NO_SCRIPT` in a
 * noscript style so the statement reads filled without JS.
 */
export function Statement({ id, text, line, badges = false, className }: StatementProps) {
  // Letter by letter, as the reference fills: each letter has its own slice of the fill window.
  const words = text.split(" ");
  const offsets = words.map((_, w) =>
    words.slice(0, w).reduce((sum, word) => sum + word.length, 0),
  );
  const letters = words.reduce((sum, word) => sum + word.length, 0);
  const step = FILL_SPAN / Math.max(letters, 1);

  return (
    <div
      className={cn(
        "max-w-[660px] px-5 md:px-6 lg:ml-[calc(25%+30px)] lg:w-[calc(50%-60px)] lg:max-w-none lg:px-0",
        className,
      )}
    >
      {badges ? <StatementBadges /> : null}
      <h2
        id={id}
        className={cn(
          "font-sans text-[1.875rem]/[2.1875rem] font-normal tracking-[-0.03em] [view-timeline-name:--hs-statement] md:text-[2.8125rem]/[3.1875rem] md:tracking-[-2px]",
          badges && "mt-5 md:mt-[25px]",
        )}
      >
        <span className="sr-only">{text}</span>
        <span aria-hidden="true">
          {words.map((word, w) => (
            <span key={w}>
              <span className="inline-block whitespace-nowrap">
                {[...word].map((char, c) => {
                  const k = (offsets[w] ?? 0) + c;
                  return (
                    <span key={c} className="relative inline-block">
                      <span className="text-on-night-3">{char}</span>
                      <span
                        data-night-word=""
                        style={
                          {
                            "--from": `${FILL_START + k * step}%`,
                            "--to": `${FILL_START + (k + 1) * step}%`,
                          } as Vars
                        }
                        className="absolute inset-0 text-on-night motion-safe:supports-[animation-timeline:view()]:[animation-duration:auto] motion-safe:supports-[animation-timeline:view()]:[animation-fill-mode:both] motion-safe:supports-[animation-timeline:view()]:[animation-name:hs-fade-in] motion-safe:supports-[animation-timeline:view()]:[animation-range:cover_var(--from)_cover_var(--to)] motion-safe:supports-[animation-timeline:view()]:[animation-timeline:--hs-statement] motion-safe:supports-[animation-timeline:view()]:[animation-timing-function:linear]"
                      >
                        {char}
                      </span>
                    </span>
                  );
                })}
              </span>
              {w < words.length - 1 ? " " : null}
            </span>
          ))}
        </span>
      </h2>
      {line ? (
        <HeadIn delay={0.2}>
          <p className="mt-6 max-w-[700px] text-base/[1.7] font-light tracking-[0.32px] text-on-night md:mt-[30px]">
            {line}
          </p>
        </HeadIn>
      ) : null}
    </div>
  );
}
