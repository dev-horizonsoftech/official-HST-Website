import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import type { Link as LinkItem } from "@/content/types";
import { cn } from "@/lib/utils";

type Vars = CSSProperties & Record<`--${string}`, number | string>;

export type HeroCardRow = { name: string; line?: string };

export type HeroCenteredProps = {
  /** h1 in two parts: line 1 plain, line 2 the accent phrase. One sentence for assistive tech. */
  title: { plain: string; accent: string };
  /** Supporting line, two lines at 520px. */
  lead: string;
  /** Seeker door: a real text link inside the CTA field ("Looking for work? Find jobs"). */
  seeker: { prompt: string; label: string; href: string };
  /** Employer door: the dark pill button with the arrow badge. */
  employer: LinkItem;
  /** One-sentence label of the ribbon illustration. */
  illustrationLabel: string;
  /** Label of the showcase artwork. */
  showcaseLabel: string;
  /** Card on the showcase. Renders only with at least one row. */
  card?: { label: string; title: string; rows: readonly HeroCardRow[]; link?: LinkItem };
  /** Static closing strip of text marks (no marquee). Renders only with at least 3 items. */
  strip?: { label: string; items: readonly string[] };
  /** id of the h1, for aria-labelledby. */
  id?: string;
};

/** @deprecated Kept for the sections barrel until part 2. */
export type HeroCenteredActions = { seeker: HeroCenteredProps["seeker"]; employer: LinkItem };

/**
 * Home hero, ruling revision 2 (docs/design/v2/hero-ruling.md): reference B's
 * layout, colours, type and load animation, with our own words, ribbon drawing,
 * showcase artwork and card. The load sequence is CSS (globals.css 4c), so it
 * starts at first paint, before hydration. Reduced motion: final state, no draw,
 * no blur, no scroll scale.
 */
export function HeroCentered({
  title,
  lead,
  seeker,
  employer,
  illustrationLabel,
  showcaseLabel,
  card,
  strip,
  id = "hero-title",
}: HeroCenteredProps) {
  const showCard = card && card.rows.length > 0;
  const showStrip = strip && strip.items.length >= 3;

  return (
    <section
      aria-labelledby={id}
      className="relative -mt-(--spacing-header-offset) flex flex-col items-center gap-10 overflow-clip bg-page px-5 pt-28 md:gap-18 md:px-12 md:pt-38"
    >
      {/* Two static glows (measured): blurred radial gradients, never animated. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-30 -left-70 size-180 rounded-full bg-[radial-gradient(50%_50%_at_50%_50%,var(--color-accent-fill)_0%,transparent_72%)] opacity-30 blur-[60px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-50 h-115 bg-[radial-gradient(50%_50%_at_50%_50%,var(--color-accent-light)_0%,transparent_70%)] opacity-24 blur-[60px]"
      />

      {/* Ribbon behind the copy (md+): 1440 x 520 box at top 96, viewBox 1200 x 900. */}
      <Ribbon label={illustrationLabel} idPrefix="hero-ribbon" className="absolute inset-x-0 top-24 hidden h-130 w-full md:block" />

      <div className="relative z-10 flex w-full max-w-210 flex-col items-center gap-6 text-center">
        <h1 id={id} className="font-serif text-hero text-ink">
          <span data-hero-line="">{title.plain}</span>{" "}
          <span data-hero-line="" className="text-accent-text" style={{ "--at": 50 } as Vars}>
            {title.accent}
          </span>
        </h1>

        <p data-hero-rise="" style={{ "--at": 350 } as Vars} className="max-w-130 text-body text-ink-muted md:text-lead-hero">
          {lead}
        </p>

        <div
          data-hero-rise=""
          style={{ "--at": 450 } as Vars}
          className="flex w-full flex-col-reverse items-center gap-3 md:h-15 md:w-125 md:flex-row md:justify-between md:rounded-[1.25rem] md:bg-surface md:py-1.5 md:pr-1.5 md:pl-5 md:shadow-field"
        >
          <Link
            href={seeker.href}
            className="inline-flex min-h-11 items-center rounded-full text-field text-ink-muted transition-colors duration-(--dur-instant) hover:text-ink"
          >
            {seeker.prompt}&nbsp;
            <span className="text-ink underline decoration-accent-text underline-offset-[0.22em]">{seeker.label}</span>
          </Link>
          <Link
            href={employer.href}
            className="group/cta inline-flex h-12 items-center gap-3.5 rounded-full bg-ink py-1.5 pr-1.5 pl-5.5 text-sm leading-[1.2] font-semibold text-white transition-colors duration-(--dur-instant) hover:bg-ink-3"
          >
            {employer.label}
            <span aria-hidden="true" className="inline-flex size-9 items-center justify-center rounded-full bg-white text-ink">
              <ArrowRight
                size={16}
                strokeWidth={2}
                className="transition-transform duration-(--dur-base) ease-snap motion-safe:group-hover/cta:-rotate-45 motion-safe:group-focus-visible/cta:-rotate-45"
              />
            </span>
          </Link>
        </div>
      </div>

      {/* Ribbon below the copy (< md): 470 x 352, bleeding 60px off the left edge, clear of the text. */}
      <Ribbon label={illustrationLabel} idPrefix="hero-ribbon-sm" className="-my-6 -ml-15 h-88 w-117.5 max-w-none self-start md:hidden" />

      <div data-showcase="" className="relative z-10 w-full max-w-260 md:mt-26">
        <div className="flex flex-col overflow-clip rounded-[1.25rem] bg-ink shadow-showcase md:block md:aspect-[1040/560] md:p-10">
          <div className="relative h-48 md:absolute md:inset-0 md:h-auto">
            <Skyline label={showcaseLabel} />
            <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(200deg,transparent_40%,rgb(14_16_21/0.45)_100%)]" />
          </div>
          {showCard ? <ShowcaseCard {...card} /> : null}
        </div>
      </div>

      {showStrip ? (
        <div data-hero-rise="" style={{ "--at": 600 } as Vars} className="relative z-10 flex h-16 w-full max-w-336 items-center justify-center md:h-24">
          <p className="sr-only">{strip.label}</p>
          <ul className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 md:gap-x-16">
            {strip.items.map((item) => (
              <li key={item} className="font-serif text-lg text-ink-muted md:text-2xl">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

/** Rows take their marked state one at a time between +0.2s and +2.1s, then all stay marked. */
const ROW_AT = [200, 1150, 2100] as const;

function ShowcaseCard({ label, title, rows, link }: NonNullable<HeroCenteredProps["card"]>) {
  return (
    <div
      data-hero-rise=""
      style={{ "--at": 250, "--rise": "20px" } as Vars}
      className="relative z-10 m-2 rounded-[1.25rem] bg-surface px-5 pt-5 pb-4 text-ink shadow-card md:absolute md:right-10 md:bottom-10 md:m-0 md:w-95"
    >
      <p className="font-mono text-xs leading-[1.4] tracking-[0.04em] text-ink-muted uppercase">{label}</p>
      {/* Not a heading: the page's first h2 follows the hero (hero-ruling.md, "Do not inherit"). */}
      <p className="mt-1 font-serif text-card-title">{title}</p>
      <ul className="mt-3 border-t border-hairline">
        {rows.map((row, i) => (
          <li key={row.name} className="flex items-center gap-3 border-b border-hairline py-3 text-sm leading-[1.3]">
            <span aria-hidden="true" className="relative inline-flex size-4 shrink-0 items-center justify-center rounded-[4px] shadow-outline">
              <span
                data-hero-mark=""
                style={{ "--at": ROW_AT[Math.min(i, ROW_AT.length - 1)] } as Vars}
                className="absolute inset-0 inline-flex items-center justify-center rounded-[4px] bg-accent-fill text-white"
              >
                <svg width="10" height="10" viewBox="0 0 10 10" focusable="false">
                  <path d="M2 5.2 4.1 7.2 8 2.8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </span>
            <span>
              <span className="font-semibold">{row.name}</span>
              {row.line ? <span className="block text-ink-muted">{row.line}</span> : null}
            </span>
          </li>
        ))}
      </ul>
      {link ? (
        <Link
          href={link.href}
          className="mt-3 inline-flex min-h-6 items-center gap-1.5 rounded-sm font-mono text-xs leading-[1.4] tracking-[0.04em] text-ink-muted uppercase hover:text-ink"
        >
          {link.label}
          <ArrowRight aria-hidden="true" size={12} strokeWidth={2} />
        </Link>
      ) : null}
    </div>
  );
}

/*
 * The ribbon, drawn for Horizon (no reference path data): a broad white band that
 * enters low on the left, dips twice (its tinted underside showing at each dip),
 * and climbs to an arrowhead at the upper right. Four walking figures stand on it.
 * The band is revealed by a mask holding one 240-wide centre-line stroke.
 */
const CENTRE = "M150 900 C190 760 260 660 340 660 C430 660 450 770 540 770 C640 770 650 470 720 470 C780 470 800 530 860 525 C950 515 1010 330 1050 110";
const MASK_LINE = `${CENTRE} L1063 36`;
const UNDERSIDES = ["M340 660 C430 660 450 770 540 770", "M720 470 C780 470 800 530 860 525"] as const;
const ARROW = "M1063 36 L1121 123 L979 97 Z";
const BAND_WIDTH = 90;
/* Feet on the band, in path order; all below the CTA field so no figure sits under words. */
const FIGURES = [
  { x: 202, y: 770, at: 1050, shadow: false },
  { x: 282, y: 678, at: 1400, shadow: true },
  { x: 504, y: 763, at: 1600, shadow: false },
  { x: 634, y: 642, at: 1770, shadow: true },
] as const;

function Ribbon({ label, idPrefix, className }: { label: string; idPrefix: string; className?: string }) {
  const maskId = `${idPrefix}-mask`;
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 1200 900"
      preserveAspectRatio="xMidYMid meet"
      focusable="false"
      className={cn("pointer-events-none", className)}
    >
      <defs>
        <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="900">
          <path d={MASK_LINE} pathLength={1} data-ribbon-draw="" fill="none" stroke="white" strokeWidth="240" strokeLinecap="round" strokeLinejoin="round" />
        </mask>
      </defs>
      <g mask={`url(#${maskId})`}>
        <path d={CENTRE} fill="none" stroke="var(--color-surface)" strokeWidth={BAND_WIDTH} />
        {UNDERSIDES.map((d) => (
          <path key={d} d={d} fill="none" stroke="var(--color-tint)" strokeWidth={BAND_WIDTH} />
        ))}
        <path d={ARROW} fill="var(--color-surface)" />
      </g>
      {FIGURES.map((figure) => (
        <g key={figure.x} data-hero-mark="" style={{ "--at": figure.at } as Vars} transform={`translate(${figure.x} ${figure.y})`}>
          {figure.shadow ? <ellipse cx="34" cy="2" rx="48" ry="10" fill="var(--color-tint)" transform="skewX(-30)" /> : null}
          <Walker />
        </g>
      ))}
    </svg>
  );
}

/** A simple walking figure, feet at (0, 0), about 35 wide and 84 tall, in tint-strong. */
function Walker() {
  return (
    <g fill="var(--color-tint-strong)">
      <circle cx="2" cy="-76" r="7.5" />
      <path d="M-6 -66 Q2 -70 10 -66 L12 -36 Q4 -33 -4 -36 Z" />
      <path d="M-4 -38 L-16 0 L-9 0 L2 -30 Z" />
      <path d="M8 -38 L16 0 L23 0 L12 -38 Z" />
      <path d="M-5 -63 L-14 -40 L-9 -38 L-1 -58 Z" />
      <path d="M10 -63 L19 -42 L14 -40 L7 -58 Z" />
    </g>
  );
}

/** Original dark greyscale showcase artwork: an out-of-focus skyline at dusk, with fine grain. */
function Skyline({ label }: { label: string }) {
  const towers = [
    [40, 210], [120, 150], [190, 250], [270, 120], [350, 190], [430, 90], [520, 170], [600, 230],
    [680, 140], [760, 200], [850, 110], [930, 180], [1010, 240], [1090, 160],
  ] as const;
  return (
    <svg role="img" aria-label={label} viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" focusable="false" className="absolute inset-0 size-full">
      <defs>
        <linearGradient id="skyline-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-ink)" />
          <stop offset="0.55" stopColor="var(--color-ink-3)" />
          <stop offset="0.72" stopColor="var(--color-muted)" />
          <stop offset="1" stopColor="var(--color-ink-2)" />
        </linearGradient>
        <filter id="skyline-soft" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
        <filter id="skyline-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 0.09 0" />
        </filter>
      </defs>
      <rect width="1200" height="640" fill="url(#skyline-sky)" />
      <g filter="url(#skyline-soft)" fill="var(--color-ink-2)">
        {towers.map(([x, h]) => (
          <rect key={x} x={x - 10} y={470 - h} width={70 + (x % 3) * 22} height={h + 170} />
        ))}
      </g>
      <g filter="url(#skyline-soft)" fill="var(--color-ink)" opacity="0.9">
        {towers.map(([x, h]) => (
          <rect key={x} x={x + 36} y={520 - h * 0.6} width="52" height={h * 0.6 + 120} />
        ))}
      </g>
      <rect width="1200" height="640" filter="url(#skyline-grain)" />
    </svg>
  );
}
