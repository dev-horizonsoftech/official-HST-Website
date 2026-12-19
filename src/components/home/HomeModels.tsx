import { Clock, Repeat, UserCheck, type LucideIcon } from "lucide-react";
import { engagementModels } from "@/content/engagementModels";
import { candidateForm } from "@/content/forms";
import { home } from "@/content/home";
import type { EngagementType } from "@/content/types";
import { indexLabel, shown } from "@/lib/content";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { CreamFrame, Tile } from "@/components/ui/frame";
import { MediaSlot } from "@/components/ui/media-slot";
import { revealedItems } from "@/components/sections/Unconfirmed";
import { UnconfirmedTag } from "@/components/sections/Unconfirmed";
import { StackLead } from "./StackLead";

const icons: Record<EngagementType, LucideIcon> = {
  contract: Clock,
  "contract-to-hire": Repeat,
  "direct-hire": UserCheck,
};

const fill = (template: string, name: string, slug: string) => template.replace("{name}", name).replace("{slug}", slug);

/**
 * 2. "Three ways to hire." as reference A's services stack (measured live): 120px
 * title; 30px grey lead, sticky at 130px, fading as the first card rises; one
 * 100vh sticky slot per card (padding 20 0, z 1..n) holding a 1320x700 cream frame
 * (radius 40, padding 10): left a #FFFFFA tile (radius 30, padding 50) with tag
 * chip, index, 30px title, text and chip list, then a full-width 56px green button;
 * right the photo (radius 30). Below 1024px the cards sit in normal flow, photo on
 * top, as the reference does at 390.
 */
export function HomeModels() {
  const { models } = home;
  const listId = `${models.id}-cards`;
  const cards = shown(engagementModels);
  // engagementModels.ts is filled by the assembly engineer; until then, names only.
  const fallback = cards.length === 0 ? Object.values(candidateForm.options.engagement) : [];

  return (
    <section aria-labelledby={`${models.id}-heading`} className="relative z-10 overflow-x-clip bg-page px-gutter py-section">
      <div className="mx-auto max-w-page">
        <h2 id={`${models.id}-heading`} className="text-display text-ink">
          {models.heading}
        </h2>
        <div className="mt-20 flex flex-col gap-7.5">
          <StackLead listId={listId}>
            <p className="max-w-187.5 text-menu text-grey">{models.intro}</p>
          </StackLead>
          <ol id={listId} className="flex flex-col gap-2.5">
            {cards.map((model, index) => {
              const Icon = icons[model.slug];
              const carries = revealedItems(model.horizonCarries);
              const link = models.cardLink;
              return (
                <li
                  key={model.slug}
                  className="relative lg:sticky lg:top-0 lg:flex lg:h-screen lg:items-center lg:py-5"
                  style={{ zIndex: index + 1 }}
                >
                  <CreamFrame as="article" className="w-full lg:h-175 lg:flex-row">
                    <div className="flex flex-col gap-2.5 lg:w-1/2">
                      <Tile className="flex-1 justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-5">
                            <span className="inline-flex items-center gap-1.75 rounded-sm bg-cream py-0.5 pr-2.75 pl-0.5 text-small">
                              <span aria-hidden="true" className="grid size-6.25 place-items-center rounded-full bg-white">
                                <Icon className="size-4" strokeWidth={1.75} />
                              </span>
                              {model.name}
                            </span>
                            <span className="text-h4 tabular-nums" aria-hidden="true">
                              {indexLabel(index + 1)}
                            </span>
                          </div>
                          <h3 className="mt-3.75 max-w-112.5 text-title">{model.oneLine}</h3>
                          <p className="mt-5 max-w-107.5 text-body text-grey">{model.bestFor}</p>
                        </div>
                        {carries.length > 0 ? (
                          <div>
                            <p className="text-lead">{models.carriesLabel}</p>
                            <ul className="mt-4.75 flex flex-wrap gap-1.75">
                              {carries.map((item) => (
                                <li key={item.text} className="inline-flex items-center rounded-sm bg-cream px-2.25 py-0.75 text-small">
                                  {item.text}
                                  {item.unconfirmed ? <UnconfirmedTag className="ml-1" /> : null}
                                </li>
                              ))}
                            </ul>
                          </div>
                        ) : null}
                      </Tile>
                      <ButtonLink
                        href={fill(link.href, model.name, model.slug)}
                        variant="accent"
                        size="lg"
                        className="w-full"
                      >
                        {fill(link.label, model.name, model.slug)}
                      </ButtonLink>
                    </div>
                    <div className={cn("order-first aspect-[4/3] overflow-clip rounded-lg lg:order-none lg:aspect-auto lg:w-1/2")}>
                      <MediaSlot slot={`model-${model.slug}`} />
                    </div>
                  </CreamFrame>
                </li>
              );
            })}
            {fallback.map((name) => (
              <li key={name}>
                <CreamFrame>
                  <Tile>
                    <h3 className="text-title">{name}</h3>
                  </Tile>
                </CreamFrame>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
