import { company } from "@/content/company";
import { homeTestimonials as t } from "@/content/homeSample";
import { reveal, revealed } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Wordmark } from "@/components/layout/Wordmark";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Gate } from "@/components/sections/Unconfirmed";
import { ButtonLink } from "@/components/ui/button";
import { MediaSlot } from "@/components/ui/media-slot";
import { ProofInitial, proofIcons } from "./ProofIcons";
import { ProofQuoteAccordion } from "./ProofQuoteAccordion";
import { TwoToneHeading } from "./TwoToneHeading";
import styles from "./ProofMotion.module.css";

/**
 * Reference A's testimonials section (kora-replica.md 4a; kora-motion-and-flow.md row 5).
 * Photo panel 1320x758 at 60px gutters (radius 40) with the 120px title overlapping a
 * glass quote card and the rating figure; then the three-card accordion, the four-column
 * stat band and the founder row. Everything but the founder row is SAMPLE content and
 * renders only in review mode; in production the section is the founder row alone.
 */
export function ProofTestimonials() {
  const quotes = revealed(t.quotes.items);
  const stats = revealed(t.stats.items);
  const showPanel = reveal(t.panel) !== null;
  const headingId = `${t.id}-heading`;

  return (
    <section
      id={t.id}
      aria-labelledby={showPanel ? headingId : undefined}
      className="flex flex-col gap-5 overflow-clip py-section"
    >
      <Gate block={t.panel}>
        <TestimonialPanel headingId={headingId} />
      </Gate>

      <div className="flex flex-col gap-10 md:gap-20">
        {quotes.length > 0 ? (
          <Gate block={t.quotes}>
            <div className="px-gutter">
              <div className="mx-auto max-w-page">
                <ProofQuoteAccordion items={quotes} label={t.quotes.label} expandLabel={t.quotes.expandLabel} />
              </div>
            </div>
          </Gate>
        ) : null}

        {stats.length > 0 ? (
          <Gate block={t.stats}>
            <div className="border-y border-hairline">
              <Reveal
                as="ul"
                stagger
                className="mx-auto grid max-w-[calc(var(--container-page)+2*var(--spacing-gutter))] grid-cols-1 px-gutter sm:grid-cols-2 lg:grid-cols-4"
                itemClassName="flex min-h-51.25 flex-col items-end justify-end gap-2.5 border-hairline p-7.5 not-last:border-b sm:border-l sm:not-last:border-b-0 sm:last:border-r md:min-h-62.5"
              >
                {stats.map((stat, i) => {
                  const Icon = proofIcons[stat.icon];
                  return (
                    <div key={i} className="contents">
                      <span aria-hidden="true" className="inline-flex size-10.75 items-center justify-center rounded-lg bg-cream p-2.5">
                        <Icon size={23} strokeWidth={1.5} className="text-black" />
                      </span>
                      <p className="flex min-h-34.25 w-full flex-col justify-between">
                        <span className="flex items-start gap-1.5">
                          <span className="text-panel text-ink tabular">{stat.value}</span>
                          <span className="text-menu text-ink">{stat.suffix}</span>
                        </span>
                        <span className="max-w-45 text-small text-grey">{stat.label}</span>
                      </p>
                    </div>
                  );
                })}
              </Reveal>
            </div>
          </Gate>
        ) : null}

        <ClosingRow />
      </div>
    </section>
  );
}

function TestimonialPanel({ headingId }: { headingId: string }) {
  const p = t.panel;
  return (
    <div className="px-gutter">
      <div className="relative mx-auto flex max-w-page flex-col overflow-clip rounded-lg bg-cream md:h-189.5 md:justify-center md:rounded-panel md:bg-transparent">
        {/* Photo: full panel at md+, a 197px band on top below md (reference mobile). */}
        <div className="relative h-49.25 md:absolute md:inset-0 md:h-auto">
          <MediaSlot slot={p.image} />
          <div aria-hidden="true" className="absolute inset-0 bg-ink opacity-35" />
        </div>

        <div className="relative flex flex-col md:px-10">
          <TextReveal
            text={p.title}
            id={headingId}
            className="absolute -top-15 left-3.75 z-0 text-display text-page md:-top-21.25 md:left-10"
          />

          <Reveal className={cn("relative z-10", styles.tilt)}>
            <figure className="flex flex-col gap-7.5 overflow-clip bg-cream p-7.5 shadow-ring-glass md:w-93.75 md:rounded-lg md:bg-glass md:backdrop-blur-[10px]">
              <div className="flex flex-col gap-5">
                <blockquote className="text-emphasis text-ink md:text-tile">
                  <p>{p.feature.quote}</p>
                </blockquote>
                <div aria-hidden="true" className="h-px w-full bg-glass-grey" />
                <p className="text-body text-grey md:text-hairline">{p.feature.detail}</p>
              </div>
              <figcaption className="flex items-center gap-3.75">
                <ProofInitial name={p.feature.name} tone="glass" />
                <span className="flex flex-col gap-0.75">
                  <span className="text-body text-ink md:text-page">{p.feature.name}</span>
                  <span className="text-small text-grey md:text-hairline">{p.feature.role}</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        {/* Rating figure, bottom right of the photo (top right of the band below md). */}
        <div className="absolute top-3.75 right-3.75 flex flex-col items-end md:top-auto md:right-15 md:bottom-14.75">
          <p className="flex items-end text-page" role="img" aria-label={p.rating.label}>
            <span aria-hidden="true" className="text-display">
              {p.rating.whole}
              <span className="text-green">.</span>
              {p.rating.fraction}
            </span>
            <span aria-hidden="true" className="pb-0.5 text-h4 text-hairline md:pb-3 md:text-menu">
              {p.rating.outOf}
            </span>
          </p>
          <p className="text-small text-page">{p.rating.note}</p>
        </div>
      </div>
    </div>
  );
}

function ClosingRow() {
  const c = t.closing;
  return (
    <div className="px-gutter">
      <div className="mx-auto grid max-w-page grid-cols-1 gap-x-5 gap-y-8.75 lg:grid-cols-[19.6875rem_40.625rem_1fr] lg:items-end">
        <div className="flex flex-col gap-5 self-start">
          <Wordmark name={company.name} />
          <p className="max-w-60 text-small text-grey">{c.tagline}</p>
        </div>
        <TwoToneHeading
          as="p"
          text={c.line}
          className="max-w-150 self-start text-menu text-grey"
          restClassName="text-ink"
        />
        <ButtonLink href={c.cta.href} variant="primary" size="lg" className="w-full lg:w-78.75 lg:justify-self-end">
          {c.cta.label}
        </ButtonLink>
      </div>
    </div>
  );
}

