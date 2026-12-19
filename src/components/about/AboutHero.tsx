import { about } from "@/content/about";
import { engagementModels } from "@/content/engagementModels";
import { resolveText, shown } from "@/lib/content";
import { MediaSlot } from "@/components/ui/media-slot";

/**
 * About, section 1: reference A's About hero (HS-052), measured live at 1440x900 and 390x844.
 * Photo in the 20px-inset (10 below md), radius-40 frame, one viewport tall, under a 40% ink
 * overlay; the content block is centred in the frame (padding 160/120, 120/60 on phones):
 * h1 1000 wide, lead 400 wide 30px under it, the trust row 40px under that. The trust row
 * lists the engagement models, as the Home hero does (no avatars, rating or logos).
 *
 * Motion (globals.css 4f): on load the block rises from scale .9 and the lead and
 * trust row fade in; the h1 is visible in the first paint. The reference does not pin or
 * scale this hero: it scrolls away normally while the photo drifts down 0.2x and the
 * content up 0.1x the scroll.
 */
export function AboutHero() {
  const { h1, lead, hero } = about;
  // Strict, as the old PageHeader: the C4 phrase stays out even in review mode.
  const leadText = resolveText(lead);
  const trust = shown(engagementModels).map((model) => model.name);

  return (
    <section aria-labelledby="about-hero-title" className="relative -mt-(--spacing-header-offset) p-frame">
      <div className="relative isolate flex min-h-[calc(100svh-2*var(--spacing-frame))] flex-col justify-center overflow-clip rounded-panel bg-ink px-gutter pt-30 pb-15 text-tile lg:pt-40 lg:pb-30">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div data-about-photo="" className="absolute inset-0">
            <MediaSlot slot={hero.image} priority />
          </div>
          <div className="absolute inset-0 bg-ink/40" />
        </div>

        <div data-about-drift="">
          <div data-about-intro="">
            <h1 id="about-hero-title" className="max-w-250 text-h1">
              {h1}
            </h1>
            <p data-about-fade="" className="mt-5 max-w-measure text-body lg:mt-7.5 lg:text-lead-hero">
              {leadText}
            </p>
            {trust.length >= 3 ? (
              <div data-about-fade="" className="mt-10">
                <p className="sr-only">{hero.trustLabel}</p>
                <ul className="flex flex-wrap items-center gap-x-10 gap-y-2">
                  {trust.map((name) => (
                    <li key={name} className="text-h4 text-on-dark-soft">
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
