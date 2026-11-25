import type { Link, RichText } from "@/content/types";
import { resolveText } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Container } from "@/components/layout/Container";
import { Grid } from "@/components/layout/Grid";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "./Eyebrow";
import { HorizonField } from "./Horizon";

type HeroProps = {
  eyebrow?: string;
  title: RichText;
  lead: RichText;
  primaryCta: Link;
  secondaryCta?: Link;
  /** HorizonField marker (Home: 62). */
  marker: number;
  /** id of the h1, for aria-labelledby. */
  id?: string;
};

/**
 * Home hero. No entrance motion on text or CTAs (LCP rule); only the horizon
 * field draws.
 */
export function Hero({ eyebrow, title, lead, primaryCta, secondaryCta, marker, id = "hero-title" }: HeroProps) {
  return (
    <section aria-labelledby={id} className="pt-14 md:pt-20 lg:pt-24">
      <Container>
        <Grid>
          <div className="col-span-4 md:col-span-7 lg:col-span-9">
            {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
            <h1 id={id} className={cn("max-w-[16ch] text-display", eyebrow && "mt-6")}>
              {resolveText(title)}
            </h1>
          </div>
          <p className="col-span-4 mt-6 max-w-measure text-lead text-soft md:col-span-6 lg:col-span-6 lg:mt-8">
            {resolveText(lead)}
          </p>
          <div className="col-span-4 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4 md:col-span-8 lg:col-span-12 lg:mt-10">
            <ButtonLink href={primaryCta.href} arrow className="w-full sm:w-auto">
              {primaryCta.label}
            </ButtonLink>
            {secondaryCta ? (
              <ArrowLink href={secondaryCta.href} className="justify-center sm:justify-start">
                {secondaryCta.label}
              </ArrowLink>
            ) : null}
          </div>
        </Grid>
      </Container>
      <HorizonField variant="hero" marker={marker} className="mt-14 md:mt-16 lg:mt-20" />
    </section>
  );
}
