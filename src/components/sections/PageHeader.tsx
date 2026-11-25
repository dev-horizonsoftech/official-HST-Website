import type { Link, RichText } from "@/content/types";
import { resolveText } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Grid } from "@/components/layout/Grid";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "./Eyebrow";
import { HorizonField } from "./Horizon";

type PageHeaderProps = {
  eyebrow: string;
  title: RichText;
  lead?: RichText;
  cta?: Link;
  /** Mono line under the lead, e.g. "Last updated 2027-02-01". */
  meta?: string;
  /** HorizonField marker; null draws the horizon with no point. */
  marker?: number | null;
  /** Draw the compact HorizonField at the bottom (default true; legal pages pass false). */
  field?: boolean;
  /** id of the h1, for aria-labelledby. */
  id?: string;
};

/** Interior page header with the page's only h1. No text motion. */
export function PageHeader({
  eyebrow,
  title,
  lead,
  cta,
  meta,
  marker = null,
  field = true,
  id = "page-title",
}: PageHeaderProps) {
  const leadText = resolveText(lead);

  return (
    <section aria-labelledby={id} className={cn("pt-12 md:pt-16 lg:pt-20", !field && "pb-12 lg:pb-16")}>
      <Container>
        <Grid>
          <div className="col-span-4 md:col-span-8 lg:col-span-9">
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
          {meta ? <p className="col-span-4 mt-4 font-mono text-meta text-soft md:col-span-8">{meta}</p> : null}
          {cta ? (
            <div className="col-span-4 mt-8 md:col-span-8">
              <ButtonLink href={cta.href} arrow className="w-full sm:w-auto">
                {cta.label}
              </ButtonLink>
            </div>
          ) : null}
        </Grid>
      </Container>
      {field ? <HorizonField variant="compact" marker={marker} className="mt-12 lg:mt-16" /> : null}
    </section>
  );
}
