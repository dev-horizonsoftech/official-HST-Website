import type { Link as NavLink } from "@/content/types";
import { cn } from "@/lib/utils";
import { UnconfirmedTag } from "@/components/sections/Unconfirmed";
import type { FaqTab } from "../FaqTabs";
import { DoorButton } from "../NightHeroMotion";
import { BlockHead, Hairlines, toneClass } from "./Block";
import { FaqAccordion } from "./FaqAccordion";
import { Grain } from "./Grain";
import { HeadIn } from "./NightMotion";

export type FaqSplitProps = {
  head: { id: string; label: string; title: string };
  /** One or more tabs of questions; tabs without items should already be dropped. */
  tabs: readonly FaqTab[];
  /** The line at the foot of the left column. */
  prompt?: string;
  /** Day door button under the prompt. */
  cta?: NavLink;
  /** Revealed email (company.ts, through revealFact) under the button. */
  email?: { value: string; unconfirmed?: boolean } | null;
};

/**
 * FaqSplit (Home block E, made reusable; pages.md 1.3), day: the reference's FAQ split. Left
 * half: label at top 210 (glyph from x = 40), h2, and at the foot of the column the prompt, the
 * button and the email once confirmed. Right half from top 170: the tab bar and the
 * one-open-at-a-time accordion, questions from x = 750. Renders nothing without tabs.
 */
export function FaqSplit({ head, tabs, prompt, cta, email }: FaqSplitProps) {
  if (tabs.length === 0) return null;
  const hasFoot = Boolean(prompt || cta || email);

  return (
    <section
      aria-labelledby={head.id}
      data-theme="day"
      className={cn(
        toneClass.day,
        "pt-24 pb-24 md:pt-30 md:pb-30 lg:pt-[170px] lg:pb-[160px]",
      )}
    >
      <Grain />
      <div className="grid gap-14 lg:grid-cols-2 lg:gap-0">
        <div className="flex flex-col justify-between gap-10 px-5 md:px-6 lg:min-h-[641px] lg:px-10 lg:pt-10">
          <BlockHead id={head.id} tone="day" label={head.label} title={head.title} />
          {hasFoot ? (
            <HeadIn delay={0.2} className="max-w-[600px]">
              {prompt ? (
                <p className="text-base/[1.7] font-light tracking-[0.32px] text-on-day/90">
                  {prompt}
                </p>
              ) : null}
              {cta ? (
                <div className={prompt ? "mt-[47px]" : undefined}>
                  <DoorButton href={cta.href} label={cta.label} tone="day" />
                </div>
              ) : null}
              {email ? (
                <p className="mt-4 text-[0.9375rem]/[1.5938rem] font-light">
                  <a
                    href={`mailto:${email.value}`}
                    className="break-all underline underline-offset-4"
                  >
                    {email.value}
                  </a>
                  {email.unconfirmed ? <UnconfirmedTag className="ml-1" /> : null}
                </p>
              ) : null}
            </HeadIn>
          ) : null}
        </div>
        <HeadIn className="px-5 md:px-6 lg:px-0">
          <FaqAccordion tabs={[...tabs]} label={head.title} />
        </HeadIn>
      </div>
      <Hairlines tone="day" />
    </section>
  );
}
