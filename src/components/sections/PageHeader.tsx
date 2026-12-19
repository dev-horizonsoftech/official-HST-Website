import type { Link, RichText } from "@/content/types";
import { resolveText } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Grid } from "@/components/layout/Grid";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "./Eyebrow";

type PageHeaderProps = {
  eyebrow: string;
  /** At most 60 characters. */
  title: RichText;
  /** At most 200 characters. */
  lead?: RichText;
  cta?: Link;
  /** Optional second action (secondary button). */
  secondary?: Link;
  /** Optional link back to a parent page, shown above the eyebrow. */
  back?: Link;
  /** Meta line under the lead, e.g. "Last updated 2027-02-01". */
  meta?: string;
  /** Retired with the HorizonField strip (skin-delta v2.1); accepted so existing pages compile. */
  marker?: number | null;
  /** Draw the Low-sun art strip at the bottom (default true; legal pages pass false). */
  field?: boolean;
  /** id of the h1, for aria-labelledby. */
  id?: string;
};

/**
 * Interior page header with the page's only h1 (components.md D3). Starts under
 * main's header offset. No motion on text. Ends with `[data-ask-sentinel]`:
 * the StickyAsk bar appears once it scrolls away.
 */
export function PageHeader({
  eyebrow,
  title,
  lead,
  cta,
  secondary,
  back,
  meta,
  field = true,
  id = "page-title",
}: PageHeaderProps) {
  const leadText = resolveText(lead);

  return (
    <section aria-labelledby={id} className={cn("pt-8 pb-section-sm lg:pt-12", !field && "pb-12 lg:pb-16")}>
      <Container>
        <Grid>
          <div className="col-span-4 md:col-span-8 lg:col-span-9">
            {back ? (
              <div className="mb-6 meta">
                <ArrowLink href={back.href} className="flex-row-reverse [&_svg]:rotate-180">
                  {back.label}
                </ArrowLink>
              </div>
            ) : null}
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 id={id} className="mt-5 max-w-[20ch] text-h1">
              {resolveText(title)}
            </h1>
          </div>
          {leadText ? (
            <p className="col-span-4 mt-5 max-w-measure text-lead text-soft md:col-span-6 lg:col-span-7 lg:mt-6">
              {leadText}
            </p>
          ) : null}
          {meta ? <p className="col-span-4 mt-4 meta md:col-span-8">{meta}</p> : null}
          {cta ? (
            <div className="col-span-4 mt-8 flex flex-col gap-3 sm:flex-row md:col-span-8">
              <ButtonLink href={cta.href} variant="accent" arrow className="w-full sm:w-auto">
                {cta.label}
              </ButtonLink>
              {secondary ? (
                <ButtonLink href={secondary.href} variant="secondary" className="w-full sm:w-auto">
                  {secondary.label}
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </Grid>
      </Container>
      {field ? (
        <Container>
          <div aria-hidden="true" className="art-horizon mt-10 h-40 rounded-panel md:h-56 lg:mt-14" />
        </Container>
      ) : null}
      <div data-ask-sentinel="" aria-hidden="true" />
    </section>
  );
}
