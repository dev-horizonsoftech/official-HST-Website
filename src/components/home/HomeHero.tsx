import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { engagementModels } from "@/content/engagementModels";
import { homeHero } from "@/content/homeHero";
import { reveal, shown } from "@/lib/content";
import { UnconfirmedTag } from "@/components/sections/Unconfirmed";
import { Arrow } from "@/components/ui/arrow";
import { ButtonLink } from "@/components/ui/button";
import { MediaSlot } from "@/components/ui/media-slot";

type Vars = CSSProperties & Record<`--${string}`, number | string>;

/**
 * Home, first screens (kora-replica.md sections 1a, 1b, 1c and the curtain).
 * Owner: Engineer 1.
 *
 * Track (400svh with motion, 200svh without):
 * - the photo stage is sticky for the whole track: the photo in a 20px-inset,
 *   radius-40 frame with a 40% overlay; a 45% black blur layer fades in as you
 *   scroll; the frame scales to full bleed (1 to 1.4, 1 to 1.1 below md);
 * - the hero content (h1, lead, two doors, trust row, floating card) lifts
 *   away at 1.75x scroll;
 * - the statement pins over the blurred photo and lights word by word;
 * - one viewport of dwell, then the next section (HomeBody) slides over the photo
 *   as an opaque curtain (CSS rule on `[data-kh-track] + *`).
 * All motion is CSS (globals.css 4d). The h1 is visible in the first paint.
 */
export function HomeHero() {
  const { title, lead, primary, secondary, trustLabel, statement } = homeHero;
  const words = title.split(" ");
  const trust = shown(engagementModels).map((model) => model.name);
  const statementWords = statement.split(" ");

  return (
    <div data-kh-track="" className="relative -mt-(--spacing-header-offset)">
      {/* Photo stage, pinned for the whole track. */}
      <div data-kh-stage="" aria-hidden="true" className="overflow-clip">
        <div data-kh-scale="" className="absolute inset-0">
          <div className="absolute inset-frame overflow-clip rounded-panel bg-ink">
            <div data-kh-photo="" className="absolute inset-0">
              <MediaSlot slot="hero" priority />
            </div>
            <div className="absolute inset-0 bg-overlay" />
          </div>
          <div data-kh-blur="" className="absolute inset-0 bg-black/45 backdrop-blur-[10px]" />
        </div>
      </div>

      {/* 1a. Hero content over the photo. */}
      <section
        data-kh-content=""
        aria-labelledby="home-hero-title"
        className="relative z-10 -mt-[100svh] flex min-h-svh flex-col px-[calc(var(--spacing-frame)+var(--spacing-gutter))] pt-32 pb-[calc(var(--spacing-frame)+1.5rem)] text-tile md:pt-40 lg:pb-[calc(var(--spacing-frame)+2.5rem)]"
      >
        <h1 id="home-hero-title" className="max-w-250 text-h1">
          {words.map((word, i) => (
            <span key={i}>
              <span data-kh-word="" style={{ "--w": i } as Vars}>
                {word}
              </span>
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        <p className="mt-6 max-w-measure text-lead-hero md:mt-8">
          <span className="sr-only">{lead}</span>
          <CharReveal text={lead} />
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-5">
          <span data-kh-pop="" style={{ "--at": 250 } as Vars} className="inline-flex">
            <ButtonLink href={primary.href} variant="accent">
              {primary.label}
            </ButtonLink>
          </span>
          <span data-kh-pop="" style={{ "--at": 300 } as Vars} className="inline-flex">
            <Link href={secondary.href} className="group/link inline-flex min-h-11 items-center gap-2 rounded-full text-ui text-tile">
              <span className="underline-offset-[0.22em] group-hover/link:underline">{secondary.label}</span>
              <ArrowRight aria-hidden="true" size={14} strokeWidth={2} className="transition-transform duration-(--dur-base) motion-safe:group-hover/link:translate-x-0.5" />
            </Link>
          </span>
        </div>

        <div className="mt-auto flex flex-col gap-6 pt-16 lg:absolute lg:inset-x-[calc(var(--spacing-frame)+var(--spacing-gutter))] lg:bottom-[calc(var(--spacing-frame)+2.5rem)] lg:flex-row lg:items-end lg:justify-between lg:pt-0">
          {trust.length >= 3 ? (
            <div data-kh-pop="" style={{ "--at": 350 } as Vars}>
              <p className="sr-only">{trustLabel}</p>
              <ul className="flex flex-wrap items-center gap-x-10 gap-y-2">
                {trust.map((name) => (
                  <li key={name} className="text-h4 text-on-dark-soft">
                    {name}
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <span />
          )}

          <div data-kh-pop="" style={{ "--at": 250 } as Vars} className="w-full lg:w-112.5">
            <HeroCard />
          </div>
        </div>
      </section>

      {/* 1b and 1c. Statement pinned over the blurred photo, then one viewport of dwell. */}
      <section data-kh-statement="" aria-labelledby="home-statement" className="relative z-10">
        <div className="sticky top-0 grid h-svh place-items-center px-gutter text-center text-tile">
          <h2 id="home-statement" className="max-w-260 text-statement">
            <span className="sr-only">{statement}</span>
            <span aria-hidden="true">
              {statementWords.map((word, i) => (
                <span key={i}>
                  <span data-kh-statement-word="" style={{ "--i": i } as Vars}>
                    {word}
                  </span>
                  {i < statementWords.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          </h2>
        </div>
      </section>
      <div data-kh-curtain-space="" aria-hidden="true" />
    </div>
  );
}

/**
 * The floating card, bottom right (kora-replica.md 1a; measured live on reference A,
 * HS-051). One link to the job board: cream frame (radius 30, padding 10, gap 10), a
 * photo tile (radius 20) and a text tile (radius 20) of two blocks split by a hairline:
 * chip and line on top, then a figure with a two-line grey label and an arrow circle.
 * The figure and the photo's logo are sample content, shown only in review mode; in
 * production the row shows the fallback label instead. Hover, as the reference: the
 * photo scales 1.1, the circle scales 1.3 while its green dot fills it and the arrow
 * slides through. Reduced motion: the circle turns green, nothing moves.
 * Accessible name (WCAG 2.5.3): built from exactly the strings the card shows, in reading
 * order, each closed as a sentence so a screen reader pauses between them; it follows the
 * stat/fallback swap. The review-mode sample logo is in it too: it is visible text, and axe
 * counts on-screen text even under aria-hidden. The `{" "}` text nodes between blocks keep
 * words apart in the visible text axe compares against (flex layout ignores them).
 */
function HeroCard() {
  const { card } = homeHero;
  const stat = reveal(card.stat) ? card.stat : null;
  const logo = reveal(card.logo) ? card.logo : null;
  const row = stat ? `${stat.value} ${stat.label}` : card.fallback;
  const name = [logo?.text, card.chip, card.line, row]
    .filter((part): part is string => Boolean(part))
    .map(sentence)
    .join(" ");

  return (
    // CreamFrame's classes with radius 30: cn() cannot replace its rounded-panel (40) with
    // rounded-lg, because tailwind-merge does not know the radius tokens (utils.ts).
    <Link
      href={card.href}
      aria-label={name}
      className="group/card flex gap-2.5 rounded-lg bg-cream p-2.5 text-ink lg:min-h-54.5"
    >
      <span aria-hidden="true" className="relative hidden w-38.25 shrink-0 overflow-clip rounded-tile sm:block">
        <span className="absolute inset-0 block transition-transform duration-(--dur-reveal) ease-snap motion-safe:group-hover/card:scale-110 motion-safe:group-focus-visible/card:scale-110">
          <MediaSlot slot="featured" className="absolute inset-0" />
        </span>
        <span className="absolute inset-0 bg-ink opacity-30" />
        {logo ? (
          <span data-hero-card-logo="" className="absolute inset-0 grid place-items-center text-small text-page">
            <span>
              {logo.text} <UnconfirmedTag />
            </span>
          </span>
        ) : null}
      </span>{" "}
      <span className="flex min-w-0 flex-1 flex-col rounded-tile bg-tile text-ink">
        <span className="flex flex-col items-start gap-2.5 p-5">
          <span className="rounded-md bg-ink px-2.25 py-1.25 text-small text-tile">{card.chip}</span>{" "}
          <span className="text-small text-ink">{card.line}</span>
        </span>{" "}

        {/* The hairline is drawn inside the block, as the reference does, so it adds no height. */}
        <span className="relative mt-auto flex items-center justify-between gap-5 p-5 before:absolute before:inset-x-0 before:top-0 before:border-t before:border-glass-grey">
          {stat ? (
            <span data-hero-card-stat="" className="flex items-center gap-2.75">
              <span className="text-title font-semibold text-ink">{stat.value}</span>{" "}
              <span className="max-w-25 text-small text-grey">
                {stat.label} <UnconfirmedTag />
              </span>
            </span>
          ) : (
            <span data-hero-card-fallback="" className="text-small text-ink">
              {card.fallback}
            </span>
          )}
          <CardArrow />
        </span>
      </span>
    </Link>
  );
}

/** Closes a fragment as a sentence ("Open roles" to "Open roles."), for a spoken pause. */
function sentence(text: string): string {
  return /[.!?]$/.test(text) ? text : `${text}.`;
}

/** The reference's 25px cream arrow circle with a green dot that fills it on hover. Decorative. */
function CardArrow() {
  const move = "transition-[transform,opacity] duration-(--dur-base) ease-snap col-start-1 row-start-1";
  return (
    <span
      aria-hidden="true"
      className="grid size-6.25 shrink-0 place-items-center overflow-clip rounded-full bg-cream text-ink transition-[transform,background-color] duration-(--dur-base) ease-snap motion-safe:group-hover/card:scale-130 motion-safe:group-focus-visible/card:scale-130 motion-reduce:group-hover/card:bg-green motion-reduce:group-focus-visible/card:bg-green"
    >
      <span className="col-start-1 row-start-1 size-0.75 rounded-full bg-green transition-transform duration-(--dur-base) ease-snap motion-safe:group-hover/card:scale-[12] motion-safe:group-focus-visible/card:scale-[12]" />
      <Arrow
        className={`${move} motion-safe:group-hover/card:translate-x-6 motion-safe:group-hover/card:opacity-0 motion-safe:group-focus-visible/card:translate-x-6 motion-safe:group-focus-visible/card:opacity-0`}
      />
      <Arrow
        className={`${move} -translate-x-6 opacity-0 motion-safe:group-hover/card:translate-x-0 motion-safe:group-hover/card:opacity-100 motion-safe:group-focus-visible/card:translate-x-0 motion-safe:group-focus-visible/card:opacity-100`}
      />
    </span>
  );
}

/** The lead, one span per character inside unbreakable words; all characters start within 100ms. */
function CharReveal({ text }: { text: string }) {
  const total = Math.max(text.length - 1, 1);
  const words = text.split(" ");
  const starts = words.map((_, w) => words.slice(0, w).reduce((sum, word) => sum + word.length + 1, 0));
  return (
    <span aria-hidden="true">
      {words.map((word, w) => (
        <span key={w}>
          <span className="inline-block whitespace-nowrap">
            {[...word].map((char, k) => (
              <span key={k} data-kh-char="" style={{ "--c": Math.round(((starts[w] + k) / total) * 100) } as Vars}>
                {char}
              </span>
            ))}
          </span>
          {w < words.length - 1 ? " " : null}
        </span>
      ))}
    </span>
  );
}
