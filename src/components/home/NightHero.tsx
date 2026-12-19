import { engagementModels } from "@/content/engagementModels";
import { nightHero } from "@/content/homeHero";
import { heroVideoSource } from "@/content/media";
import { isReviewMode, shown } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Grain } from "./night/Grain";
import { DoorButton, HeroMotionProvider, HeroVideo, LoadIn, MovingStrip, PauseControl } from "./NightHeroMotion";

/** Without JS the load choreography never runs, so everything renders at rest. */
const NO_SCRIPT_REST = "[data-load-in]{opacity:1!important;transform:none!important}";

/**
 * Home, the first screen and the statement in v3 night (HS-057; docs/design/v3/direction.md
 * sections 5, 6 and 8; hero-motion-spec.md). The reference hero's own video under its filter
 * and radial mask, our grain, the 25/50/75% hairlines (the index moved to the header bar, HS-076), the
 * moving strip of engagement models, the h1 with lead and two doors, and one pause control.
 * The wrapper pulls up under the fixed night header (main is padded for the v2 header).
 */
export function NightHero() {
  const video = heroVideoSource();
  const models = shown(engagementModels).map((model) => model.name);
  const { title, lead, primary, secondary, stripLabel, pause } = nightHero;

  return (
    <div
      data-night-hero=""
      className="relative -mt-(--spacing-header-offset) bg-night text-on-night [--ring-halo:var(--color-night)] [--ring:var(--color-on-night)]"
    >
      <noscript>
        <style>{NO_SCRIPT_REST}</style>
      </noscript>
      <HeroMotionProvider>
        <section
          aria-labelledby="home-hero-title"
          data-theme="night"
          className="relative isolate flex min-h-svh flex-col overflow-hidden px-5 pt-30 pb-18 md:block md:h-[min(100svh,900px)] md:min-h-160 md:p-0"
        >
          {/* Scene: night surface, then the masked and filtered video, then grain. */}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night">
            {video ? (
              <div className="absolute inset-0 z-0 [-webkit-mask-image:radial-gradient(112%_108%_at_56.2%_-11.3%,black_90.13%,transparent_100%)] [mask-image:radial-gradient(112%_108%_at_56.2%_-11.3%,black_90.13%,transparent_100%)]">
                <div className="absolute inset-0 [filter:contrast(1.44)_grayscale(1)]">
                  <HeroVideo src={video} />
                </div>
              </div>
            ) : null}
          </div>
          <Grain />

          {/* Promise: bottom left at desktop, first on phone. */}
          <div className="md:absolute md:bottom-[131px] md:left-6 md:max-w-[700px] lg:left-10">
            <LoadIn y={90}>
              <h1
                id="home-hero-title"
                className="text-[2.5rem]/[2.625rem] font-normal tracking-[-0.03em] min-[23.5rem]:text-[2.75rem]/[2.875rem] md:text-[4.5rem]/[4.75rem] lg:text-[6.25rem]/[6.25rem]"
              >
                {title}
              </h1>
            </LoadIn>
            <LoadIn y={90} delay={0.15}>
              <p className="mt-4 max-w-[500px] text-base/[1.625rem] font-normal tracking-normal md:mt-5 md:leading-[1.7rem]">{lead}</p>
            </LoadIn>
            <LoadIn y={90} delay={0.5} spring="door">
              <div className="mt-7 flex gap-2 md:mt-[37px] md:gap-3">
                <DoorButton href={primary.href} label={primary.label} />
                <DoorButton href={secondary.href} label={secondary.label} mirrored />
              </div>
            </LoadIn>
          </div>

          {/* HS-076: the index moved into the header bar; its block (720 to 1080, 44 to 266) stays
              empty until the sponsor names a use (direction.md 7a). */}

          {/* Moving strip of engagement-model names: no entrance animation. */}
          {models.length > 0 ? (
            <div className="mt-10 w-full md:absolute md:top-[307px] md:left-1/2 md:mt-0 md:w-1/4">
              <MovingStrip names={models} label={stripLabel} />
            </div>
          ) : null}

          {/* Review mode only: on phone the review badge spans the foot, so the control sits 64px higher. */}
          <div className={cn("absolute right-5 md:right-6 md:bottom-10 lg:right-10", isReviewMode() ? "bottom-21" : "bottom-5")}>
            <PauseControl labels={pause} />
          </div>
        </section>
      </HeroMotionProvider>

      {/* Hairlines at 25/50/75% (one at 50% from md, none on phone), above the video. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 hidden md:block">
        <span className="absolute inset-y-0 left-1/4 hidden w-px bg-night-hairline lg:block" />
        <span className="absolute inset-y-0 left-1/2 w-px bg-night-hairline" />
        <span className="absolute inset-y-0 left-3/4 hidden w-px bg-night-hairline lg:block" />
      </div>
    </div>
  );
}
