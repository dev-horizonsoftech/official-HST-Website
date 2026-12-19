import type { CSSProperties } from "react";
import { Building2 } from "lucide-react";
import { about } from "@/content/about";
import { reveal, revealFact, reviewParts } from "@/lib/content";
import { TwoToneHeading } from "@/components/home/TwoToneHeading";
import { Reveal } from "@/components/motion/Reveal";
import { RichTextView } from "@/components/sections/RichTextView";
import { Gate, UnconfirmedTag } from "@/components/sections/Unconfirmed";
import { MediaSlot } from "@/components/ui/media-slot";
import { PillChip } from "@/components/ui/pill-chip";
import { aboutStats } from "./aboutStats";

/**
 * About, section 2: reference A's "About Company" block (HS-052), measured live at 1440x900
 * and 390x844. Section padding 120 (60 on phones), gutter 60; 80px between the heading, the photo
 * group and the figure row (50 on phones).
 * - h2 850 wide (TwoToneHeading, word reveal on enter).
 * - Row of a cream card (650, radius 30, padding 50 / 30, content centred) and a photo
 *   (660, radius 30), 10px apart; on phones the photo comes first, 4:3.
 *   Card: 415-wide note (statement 30/39, sample quote mark right of it, paragraphs 15/22.5
 *   #3d3d3d 20px apart, sample signature 30px under), then the sample logo ticker 50px under
 *   the note at the card's full inner width. The quote mark, signature and ticker are sample
 *   content: review mode only.
 * - Two 4:3 photos side by side, 10px under the row (stacked on phones); they enter with the
 *   block reveal.
 * - Figure row: three columns 50px apart, figure (`text-figure`, 48 to 60) 13px left of a
 *   two-line 13px grey label; staggered card entrance. Only real figures, and only when two or
 *   more show (hs-cdo): a lone figure is not a row, so production today renders none.
 * - Company facts (deliberate addition; the reference has none), in the values section's
 *   philosophy construction (hs-cdo): 333fr/977fr grid, gap 10; left a cream chip (the h3)
 *   with a Building2 icon in a 25px white circle; right a dl of rows at most 600 wide, label
 *   13px grey in a 180px column (stacked below sm), value 15px ink, 15px above and below,
 *   hairlines between. 80 above it (50 on phones). Absent, heading included, when no fact shows.
 */
export function AboutStory() {
  const { story, facts } = about;
  const headingId = `${story.id}-title`;
  const paragraphs = story.paragraphs.filter((text) => reviewParts(text).length > 0);
  const sample = reveal(story.note) !== null;
  const stats = aboutStats()
    .map((stat) => ({ label: stat.label, shown: revealFact(stat.value) }))
    .filter((stat) => stat.shown !== undefined);
  // Gated rows: a row shows only with its value; with none, the block and its heading are absent.
  const factRows = facts.items.flatMap((item) => {
    const value = revealFact(item.value);
    if (!value) return [];
    return [{ label: item.label, value: value.value, unconfirmed: value.unconfirmed, href: revealFact(item.href)?.value }];
  });

  return (
    <section id={story.id} aria-labelledby={headingId} className="px-gutter py-15 lg:py-section">
      <div className="mx-auto flex max-w-page flex-col gap-12.5 lg:gap-20">
        <TwoToneHeading id={headingId} text={story.heading} className="max-w-212.5 text-h2 text-ink" />

        <div className="flex flex-col gap-2.5">
          <div className="grid gap-2.5 lg:grid-cols-[65fr_66fr]">
            <div className="flex min-w-0 flex-col justify-center gap-12.5 overflow-clip rounded-lg bg-cream p-7.5 text-ink lg:p-12.5">
              <div className="flex flex-col gap-7.5 lg:max-w-103.75">
                <div className="flex flex-col gap-5">
                  <div className="flex items-start gap-5">
                    <p className="min-w-0 flex-1 text-h4 text-ink lg:text-title">{story.statement}</p>
                    {sample ? <QuoteMark /> : null}
                  </div>
                  {paragraphs.map((text, i) => (
                    <p key={i} className="text-body text-ink-deep">
                      <RichTextView text={text} />
                    </p>
                  ))}
                </div>
                <Gate block={story.note}>
                  <p data-about-sample="signature" className="text-small text-grey">
                    {story.note.signature}
                  </p>
                </Gate>
              </div>
              {sample ? <LogoTicker logos={story.note.logos} /> : null}
            </div>

            <div className="relative order-first aspect-4/3 overflow-clip rounded-lg lg:order-none lg:aspect-auto lg:min-h-140.5">
              <MediaSlot slot={story.images.beside} className="absolute inset-0" />
            </div>
          </div>

          <Reveal className="grid gap-2.5 md:grid-cols-2">
            {story.images.below.map((slot) => (
              <div key={slot} className="relative aspect-4/3 overflow-clip rounded-lg">
                <MediaSlot slot={slot} className="absolute inset-0" />
              </div>
            ))}
          </Reveal>
        </div>

        {stats.length >= 2 ? (
          <Reveal as="ul" stagger className="grid gap-12.5 lg:grid-cols-3" itemClassName="flex items-center gap-3.25">
            {stats.map((stat) => (
              <div key={stat.label} className="contents">
                <span className="text-figure text-ink tabular">{stat.shown?.value}</span>
                <span className="max-w-25 text-small text-grey">
                  {stat.label}
                  {stat.shown?.unconfirmed ? (
                    <>
                      {" "}
                      <UnconfirmedTag />
                    </>
                  ) : null}
                </span>
              </div>
            ))}
          </Reveal>
        ) : null}

        {factRows.length > 0 ? (
          <div data-about-facts="" className="grid gap-2.5 lg:grid-cols-[333fr_977fr]">
            <div>
              <h3 className="flex">
                <PillChip tone="tile" className="h-7.25 gap-1.75 bg-cream py-0.5 pr-3 pl-0.5">
                  <span aria-hidden="true" className="grid size-6.25 place-items-center rounded-full bg-white">
                    <Building2 className="size-4.25" strokeWidth={1.5} />
                  </span>
                  {facts.heading}
                </PillChip>
              </h3>
            </div>
            <dl className="max-w-150 divide-y divide-hairline">
              {factRows.map((row) => (
                <div key={row.label} className="py-3.75 sm:grid sm:grid-cols-[11.25rem_1fr]">
                  <dt className="text-small text-grey">{row.label}</dt>
                  <dd className="mt-1 text-body text-ink sm:mt-0">
                    {row.href ? (
                      <a
                        href={row.href}
                        className="rounded-sm underline decoration-green decoration-1 underline-offset-[0.22em] hover:decoration-2"
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                    {row.unconfirmed ? (
                      <>
                        {" "}
                        <UnconfirmedTag />
                      </>
                    ) : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** The reference's green closing quote mark (39x29), right of the statement. Decorative, sample. */
function QuoteMark() {
  return (
    <span data-about-sample="quote" aria-hidden="true" className="shrink-0 pt-2.5 text-green">
      <svg width="39" height="29" viewBox="0 0 39 29" fill="currentColor" className="block">
        <path d="M8.5 0a8.5 8.5 0 0 1 8.5 8.5c0 9.6-5.4 16.6-13.6 20.5L1.6 26c4.4-2.6 7-6 7.6-9A8.5 8.5 0 0 1 8.5 0Z" />
        <path d="M30.5 0A8.5 8.5 0 0 1 39 8.5c0 9.6-5.4 16.6-13.6 20.5L23.6 26c4.4-2.6 7-6 7.6-9a8.5 8.5 0 0 1-.7-17Z" />
      </svg>
    </span>
  );
}

/**
 * The reference's logo ticker: one masked row (soft 25% edges), marks 25 tall, 70px apart,
 * moving left to right at 50px per second; still under reduced motion. Sample words only,
 * so the row is decorative to assistive technology except for one spoken copy.
 */
function LogoTicker({ logos }: { logos: readonly string[] }) {
  const copy = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center gap-17.5 pr-17.5">
      {logos.map((logo, i) => (
        <li key={i} className="text-h4 whitespace-nowrap text-ink">
          {logo}
        </li>
      ))}
    </ul>
  );
  return (
    <div data-about-sample="ticker" data-about-ticker-mask="" className="overflow-clip">
      <div data-about-ticker="" className="flex w-max" style={{ "--n": logos.length } as CSSProperties}>
        {copy(false)}
        {copy(true)}
      </div>
    </div>
  );
}
