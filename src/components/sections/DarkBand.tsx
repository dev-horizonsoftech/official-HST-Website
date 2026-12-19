import type { ReactNode } from "react";
import type { RichText } from "@/content/types";
import { resolveText } from "@/lib/content";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { Eyebrow } from "./Eyebrow";

type DarkBandProps = {
  /** Section id; the h2 gets `${id}-title`. */
  id: string;
  eyebrow?: string;
  /** At most 70 characters. */
  title: string;
  /** At most 220 characters. */
  lead?: RichText;
  /**
   * One child component (FactRows display, ProcessSteps, IndustryGrid, AudienceDoors
   * compact). The caller renders nothing for the band when its child would be empty.
   */
  children: ReactNode;
};

/**
 * The mid-page change of surface (components.md F3): a framed ink panel that
 * rises as it enters, with a word-revealed h2 and block-revealed content.
 * One per page; never adjacent to the hero frame, a CtaBand or the footer.
 */
export function DarkBand({ id, eyebrow, title, lead, children }: DarkBandProps) {
  const titleId = `${id}-title`;
  const leadText = resolveText(lead);

  return (
    <Section id={id} surface="ink" labelledBy={titleId}>
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-8">
        <div className="lg:col-span-7">
          {eyebrow ? <Eyebrow className="mb-4">{eyebrow}</Eyebrow> : null}
          <TextReveal id={titleId} text={title} className="max-w-[22ch]" />
        </div>
        {leadText ? (
          <Reveal delay={0.12} className="mt-5 lg:col-span-4 lg:col-start-9 lg:mt-0 lg:self-end">
            <p className="max-w-measure text-lead text-soft">{leadText}</p>
          </Reveal>
        ) : null}
      </div>
      {/* Children bring their own reveal (stagger groups must not nest). */}
      <div className="mt-12 lg:mt-16">{children}</div>
    </Section>
  );
}
