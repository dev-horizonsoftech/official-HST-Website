import type { Link, RichText } from "@/content/types";
import { resolveText } from "@/lib/content";
import { Grid } from "@/components/layout/Grid";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";

type CtaBandProps = {
  /** id of the h2. */
  id: string;
  title: string;
  body?: RichText;
  cta: Link;
  secondary?: Link;
};

/** The last section before the footer, on ink: one action. */
export function CtaBand({ id, title, body, cta, secondary }: CtaBandProps) {
  const bodyText = resolveText(body);

  return (
    <Section surface="ink" spacing="sm" labelledBy={id}>
      <Grid>
        <Reveal className="col-span-4 md:col-span-8 lg:col-span-8">
          <h2 id={id} className="max-w-[24ch]">
            {title}
          </h2>
          {bodyText ? <p className="mt-5 max-w-measure text-lead text-soft">{bodyText}</p> : null}
        </Reveal>
        <div className="col-span-4 mt-10 flex flex-col gap-6 sm:flex-row sm:items-center md:col-span-8">
          <ButtonLink href={cta.href} arrow className="w-full sm:w-auto">
            {cta.label}
          </ButtonLink>
          {secondary ? <ArrowLink href={secondary.href}>{secondary.label}</ArrowLink> : null}
        </div>
      </Grid>
    </Section>
  );
}
