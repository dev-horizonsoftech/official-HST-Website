import type { ReactNode } from "react";
import type { Link, RichText } from "@/content/types";
import { resolveText } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "./Eyebrow";
import { Schematic } from "./Schematic";

export type HeroPipeline = {
  /** Eyebrow on the card, at most 28 characters. */
  label: string;
  /** Visible honesty caption, e.g. "Illustrative". */
  caption: string;
  /** 4 or 5 stage labels, each at most 14 characters. */
  stages: readonly string[];
  /** 0-based index of the current stage. */
  current: number;
  /** Accessible description of the illustration, listing the stages. */
  description: string;
};

export type HeroTrust = {
  /** Small label before the chips, e.g. "How we engage". */
  label: string;
  /** Exactly 3 confirmed items; fewer renders nothing (skin-delta section 4). */
  items: readonly string[];
};

export type HeroFramedProps = {
  eyebrow?: string;
  /** At most 60 characters. */
  title: RichText;
  /** At most 160 characters. */
  lead: RichText;
  /** The strong action (accent button). */
  primary: Link;
  /** The second door, as a white arrow link on the artwork. */
  secondary?: Link;
  /** Replaces the secondary link (server-rendered). */
  actions?: ReactNode;
  /** Trust row bottom-left: engagement models from content, only when 3 are confirmed. */
  trust?: HeroTrust;
  /** Floating card bottom-right at lg (in flow below), e.g. the consultant search card. */
  card?: ReactNode;
  /** Convenience card: the pipeline schematic in a light floating card. Ignored when `card` is set. */
  pipeline?: HeroPipeline;
  /**
   * Artwork layer. Default: the CSS "Low sun" field (`.art-horizon` on the frame).
   * Pass a node (CSS or SVG colour field) to paint over it, behind the scrim-free content.
   */
  backdrop?: ReactNode;
  /** Text colour over the artwork: "light" (white, default, `surface-sky`) or "dark" (ink, `surface-paper`). */
  tone?: "light" | "dark";
  /** id of the h1, for aria-labelledby. */
  id?: string;
  /** The next section. It becomes the curtain that slides over the pinned frame. */
  children?: ReactNode;
};

/**
 * Variant A hero (components.md D1, motion.md 3.1, skin-delta v2.1 sections 3-4):
 * a soft colour-field frame inset from the page edge that opens to full bleed on
 * scroll (scale 1 to 1.1 over 40svh) while a dim layer fades in and the content
 * lifts away; then the next section slides over it as a white curtain. Pure CSS,
 * identical with JS off; pinned only at 768 x 700 and up; static under reduced
 * motion. Nothing animates in: the h1 paints at full opacity in the first frame.
 * Text never covers the right 30% at md+ (the sun).
 */
export function HeroFramed({
  eyebrow,
  title,
  lead,
  primary,
  secondary,
  actions,
  trust,
  card,
  pipeline,
  backdrop,
  tone = "light",
  id = "hero-title",
  children,
}: HeroFramedProps) {
  const floating = card ?? (pipeline ? <PipelineCard {...pipeline} /> : null);
  const trustRow = trust && trust.items.length >= 3 ? trust : undefined;

  return (
    <div data-hero-track="" className="-mt-(--spacing-header-offset) overflow-clip">
      <div data-hero-stage="">
        <section
          aria-labelledby={id}
          data-hero-frame=""
          className={cn(
            tone === "light" ? "surface-sky" : "surface-paper",
            "art-horizon panel-frame mt-frame flex min-h-[calc(100svh-2*var(--spacing-frame))] flex-col",
            "[@media(prefers-reduced-motion:no-preference)_and_(min-width:48rem)_and_(min-height:43.75rem)]:h-[calc(100svh-2*var(--spacing-frame))]",
          )}
        >
          <div data-hero-dim="" aria-hidden="true" />
          {backdrop ? (
            <div data-hero-backdrop="" aria-hidden="true" className="pointer-events-none absolute inset-0">
              {backdrop}
            </div>
          ) : null}

          <div data-hero-content="" className="flex flex-1 flex-col">
            <Container className="flex flex-1 flex-col pt-[calc(var(--spacing-header-offset)+1.5rem)] pb-8 md:pt-[calc(var(--spacing-header-offset)+3rem)] lg:pb-12">
              <div className="md:max-w-[70%]">
                {eyebrow ? <Eyebrow className="mb-6">{eyebrow}</Eyebrow> : null}
                <h1 id={id} className="max-w-[15ch] text-display">
                  {resolveText(title)}
                </h1>
                <p className="mt-5 max-w-[30rem] text-lead md:mt-6">{resolveText(lead)}</p>
                <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
                  <ButtonLink href={primary.href} variant="accent" size="lg" arrow className="w-full sm:w-auto">
                    {primary.label}
                  </ButtonLink>
                  {actions ??
                    (secondary ? (
                      <ArrowLink href={secondary.href} className="justify-center decoration-white sm:justify-start [&>span]:decoration-current">
                        {secondary.label}
                      </ArrowLink>
                    ) : null)}
                </div>
              </div>

              {floating ? (
                <div className="mt-10 lg:absolute lg:right-gutter lg:bottom-12 lg:mt-0 lg:w-[28rem]">{floating}</div>
              ) : null}

              {trustRow ? (
                <div className="mt-6 flex flex-wrap items-center gap-2 lg:absolute lg:bottom-12 lg:left-gutter lg:mt-0">
                  <p className="eyebrow mr-2">{trustRow.label}</p>
                  {trustRow.items.slice(0, 3).map((item) => (
                    <span key={item} className="chip-on-art">
                      {item}
                    </span>
                  ))}
                </div>
              ) : null}
            </Container>
          </div>
        </section>
      </div>
      <div data-hero-dwell="" aria-hidden="true" />
      {children ? (
        <div data-curtain="" className="pt-section-sm">
          {children}
        </div>
      ) : null}
    </div>
  );
}

/** A light floating card holding the pipeline schematic. No numbers, no names. */
function PipelineCard({ label, caption, stages, current, description }: HeroPipeline) {
  return (
    <div className="surface-paper rounded-xl p-6 shadow-lg">
      <div className="flex items-baseline justify-between gap-4">
        <p className="eyebrow">{label}</p>
        <p className="meta">{caption}</p>
      </div>
      <Schematic variant="pipeline" stages={stages} current={current} label={description} className="mt-6" />
    </div>
  );
}

type HeroSearchCardProps = {
  eyebrow: string;
  title: string;
  /** The compact job search (JobSearchBar variant="compact"), server-rendered by the page. */
  search: ReactNode;
  link?: Link;
};

/**
 * The floating consultant card for HeroFramed's `card` slot (skin-delta section 4):
 * light card, eyebrow and title, the compact search, then a link row. No job titles,
 * counts, people or numbers.
 */
export function HeroSearchCard({ eyebrow, title, search, link }: HeroSearchCardProps) {
  return (
    <div className="surface-paper rounded-xl p-2 shadow-lg">
      <div className="px-5 pt-5 pb-4">
        <p className="eyebrow">{eyebrow}</p>
        <p className="mt-1 text-title">{title}</p>
      </div>
      {search}
      {link ? (
        <div className="mt-2 border-t border-border px-5 py-1">
          <ArrowLink href={link.href} className="text-small">
            {link.label}
          </ArrowLink>
        </div>
      ) : null}
    </div>
  );
}
