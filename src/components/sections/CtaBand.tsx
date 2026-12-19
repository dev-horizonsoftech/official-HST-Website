import type { Link, RichText } from "@/content/types";
import { resolveText } from "@/lib/content";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";

type CtaBandProps = {
  /** id of the h2. */
  id: string;
  /** At most 48 characters. */
  title: string;
  /** At most 220 characters: removes the objection (who replies, how fast). Confirmed promises only. */
  body?: RichText;
  cta: Link;
  secondary?: Link;
  /**
   * "single" (default): one button plus an optional arrow link.
   * "doors": accent button plus a second door (white arrow link on sky, secondary button on ink).
   */
  variant?: "single" | "doors";
  /** "sky" (default, the Low-sun artwork with a static scrim) or "ink". The ember CtaBand is retired. */
  surface?: "sky" | "ink";
};

/**
 * The closing ask (components.md F4, skin-delta section 5): a framed sky panel
 * (or ink) that rises as it enters, h2 at h1 size with a word reveal, actions
 * bottom-right at lg. Separated from the footer by paper (`pb-section`).
 * Carries `data-ask-hide` so the StickyAsk bar hides when it is in view.
 */
export function CtaBand({
  id,
  title,
  body,
  cta,
  secondary,
  variant = "single",
  surface = "sky",
}: CtaBandProps) {
  const bodyText = resolveText(body);
  const doorButton = variant === "doors" && surface === "ink";

  return (
    <div data-ask-hide="">
      <Section surface={surface} labelledBy={id} bleed>
        <Container>
          <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
            <div className="lg:col-span-8">
              <TextReveal id={id} text={title} className="max-w-[20ch] text-h1" />
              {bodyText ? (
                <Reveal delay={0.12}>
                  <p className="mt-6 max-w-measure text-lead text-soft">{bodyText}</p>
                </Reveal>
              ) : null}
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-4 lg:col-start-9 lg:mt-0 lg:items-end lg:justify-end lg:self-end">
              <ButtonLink href={cta.href} variant="accent" size="lg" arrow className="w-full sm:w-auto">
                {cta.label}
              </ButtonLink>
              {secondary ? (
                doorButton ? (
                  <ButtonLink href={secondary.href} variant="secondary" size="lg" className="w-full sm:w-auto">
                    {secondary.label}
                  </ButtonLink>
                ) : (
                  <ArrowLink href={secondary.href} className="justify-center text-foreground sm:justify-start">
                    {secondary.label}
                  </ArrowLink>
                )
              ) : null}
            </div>
          </div>
        </Container>
      </Section>
    </div>
  );
}
