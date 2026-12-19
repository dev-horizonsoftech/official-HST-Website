import { Check } from "lucide-react";
import { company } from "@/content/company";
import { requestTalentPage } from "@/content/hireTalent";
import { home } from "@/content/home";
import { resolveText } from "@/lib/content";
import { requestTalentFormCopy } from "@/lib/forms/copy";
import { Wordmark } from "@/components/layout/Wordmark";
import { GlassCard } from "@/components/ui/glass";
import { MediaSlot } from "@/components/ui/media-slot";
import { revealedItems, UnconfirmedTag } from "@/components/sections/Unconfirmed";
import { HomeRequestForm } from "./HomeRequestForm";

/**
 * 6. Final CTA as reference A's (measured live): photo panel inset 20px, radius 40,
 * padding 120 0, 35% ink over the photo; left the 80px h2 (500 wide) and 25px cream
 * check rows 45px apart, 50px under it; right the 600-wide glass card (45% grey,
 * 10px blur, white ring, radius 30, padding 30, gap 30) holding the request-talent
 * short form. Heading, intro and steps are the request-talent page's own words.
 */
export function HomeClose() {
  const { close } = home;
  const steps = revealedItems(requestTalentPage.next.steps);

  return (
    <section
      aria-labelledby={`${close.id}-heading`}
      className="relative z-10 isolate panel-frame overflow-clip px-[calc(var(--spacing-gutter)-var(--spacing-frame))] py-section text-tile"
    >
      <MediaSlot slot="cta" className="absolute inset-0 -z-20" />
      <span aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/35" />
      <div className="mx-auto grid max-w-page items-start gap-15 lg:grid-cols-[1fr_minmax(0,37.5rem)] lg:gap-22.5 lg:pr-5">
        <div>
          <h2 id={`${close.id}-heading`} className="max-w-125 text-h2">
            {requestTalentPage.h1}
          </h2>
          {steps.length > 0 ? (
            <ul className="mt-12.5 flex flex-col gap-5">
              {steps.map((step) => (
                <li key={step.text} className="flex items-start gap-2.5 text-body">
                  <span aria-hidden="true" className="grid size-6.25 shrink-0 place-items-center rounded-full bg-cream text-ink">
                    <Check className="size-4" strokeWidth={2} />
                  </span>
                  <span className="pt-0.5">
                    {step.text}
                    {step.unconfirmed ? <UnconfirmedTag className="ml-1" /> : null}
                  </span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <GlassCard tone="grey" className="p-5 text-ink md:p-7.5">
          <HomeRequestForm
            copy={requestTalentFormCopy()}
            intro={resolveText(requestTalentPage.lead)}
            brand={<Wordmark name={company.name} />}
          />
        </GlassCard>
      </div>
    </section>
  );
}
