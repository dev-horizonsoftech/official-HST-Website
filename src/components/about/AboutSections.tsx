import { about } from "@/content/about";
import { engagementModels } from "@/content/engagementModels";
import { process } from "@/content/hireTalent";
import { aboutPicture, type AboutPictureName } from "@/content/media";
import { clientWallEntries } from "@/lib/clients";
import { confirmed, indexLabel, resolveText, shown } from "@/lib/content";
import { cn } from "@/lib/utils";
import { DoorButton, LoadIn } from "@/components/home/NightHeroMotion";
import { BlockHead, Grain, Hairlines, SectionLabel, toneClass } from "@/components/home/night";
import { AboutDial, AboutSphere, AboutStrip, AboutStripPause } from "./AboutMotion";

/*
 * The About page in the reference About page's design (sponsor 2026-12-19; measurements in
 * .gstack/browse-reports/2026-12-19-armory-about/spec.md). Light sections on the 25/50/75
 * hairlines, text at x = 25% + 30. Every figure goes through the strict gate (these blocks
 * cannot tag), so an unconfirmed number is simply absent and its cell still reads whole.
 */

/** Column 2 to 3 text column of every head (x = 25% + 30, 50% - 60 wide). */
const column = "px-5 md:px-6 lg:ml-[calc(25%+30px)] lg:w-[calc(50%-60px)] lg:px-0";
const lead = "text-base/[1.7] font-light tracking-[0.32px]";
const mono14 = "font-label text-[0.875rem]/[1.3125rem] font-light";

/** Without JS the dials render lit (the fill is an enhancement). */
const DIAL_NO_SCRIPT = "[data-about-dial] line{stroke-opacity:1!important}";

function pictures(names: readonly AboutPictureName[]): string[] {
  return names.map((name) => aboutPicture(name)).filter((src): src is string => Boolean(src));
}

/**
 * Hero, day: label at top 170, the h1 at 67/73.7 (43/47.3 on phone), the lead 20 below, all
 * fading in on load (opacity only, 0 / 0.1 / 0.2 s); a hairline, then the 480-high strip of
 * 600 x 400 photographs moving left at 50 px/s, with its pause control.
 */
export function AboutLightHero() {
  const strip = pictures(["strip-1", "strip-2", "strip-3", "strip-4"]);

  return (
    <section
      aria-labelledby="about-hero-title"
      data-theme="day"
      className={cn(toneClass.day, "-mt-(--spacing-header-offset)")}
    >
      <Grain />
      <div className="border-b border-day-line pt-[170px] pb-10">
        <div className={column}>
          <LoadIn>
            <SectionLabel tone="day">{about.hero.label}</SectionLabel>
          </LoadIn>
          <LoadIn delay={0.1}>
            <h1
              id="about-hero-title"
              className="mt-5 text-[2.6875rem]/[2.95625rem] font-normal tracking-[-1.29px] lg:text-[4.1875rem]/[4.60625rem] lg:tracking-[-2.01px]"
            >
              {about.h1}
            </h1>
          </LoadIn>
          <LoadIn delay={0.2}>
            <p className={cn("mt-5 max-w-[700px]", lead)}>{resolveText(about.lead)}</p>
          </LoadIn>
        </div>
      </div>
      {strip.length > 0 ? (
        <div className="relative z-20 border-b border-day-line py-10">
          <AboutStrip pictures={strip} />
          <div className="absolute right-5 bottom-15 md:right-6 lg:right-10">
            <AboutStripPause labels={about.strip.pause} />
          </div>
        </div>
      ) : null}
      <Hairlines tone="day" />
    </section>
  );
}

/**
 * The intro paragraph in its 189-high band, then four 409-high cells: the "//0n" label, the
 * dial mark (no number), the mono title and the body. The cells are the four hiring steps.
 */
export function AboutWays() {
  const intro = `${resolveText(about.intro.statement)} ${resolveText(about.intro.line)}`;
  const steps = process.generic;

  return (
    <section aria-labelledby={about.ways.id} data-theme="day" className={toneClass.day}>
      <Grain />
      <noscript>
        <style>{DIAL_NO_SCRIPT}</style>
      </noscript>
      <h2 id={about.ways.id} className="sr-only">
        {about.ways.title}
      </h2>
      <div className="border-b border-day-line py-10">
        <p className={cn(column, "max-w-[700px]", lead)}>{intro}</p>
      </div>
      <ol className="grid border-b border-day-line md:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="flex min-h-[409px] flex-col border-t border-day-line px-5 pt-10 pb-10 first:border-t-0 md:px-6 md:nth-2:border-t-0 lg:border-t-0 lg:px-10"
          >
            <span aria-hidden="true" className={mono14}>
              {`//${indexLabel(index + 1)}`}
            </span>
            <span className="mt-[23px] self-center">
              <AboutDial />
            </span>
            <h3 className="mt-20 font-label text-[1.125rem]/[1.4625rem] font-medium tracking-[0.36px]">{step.title}</h3>
            <p className="mt-5 text-[0.9375rem]/[1.7] font-light tracking-[0.3px] text-on-day/90">{resolveText(step.body)}</p>
          </li>
        ))}
      </ol>
      <Hairlines tone="day" />
    </section>
  );
}

/** Small round client chips, alternating 22 and 32 across, 2 apart (measured). */
const CHIP_SIZES = ["size-[22px]", "size-8"] as const;

/**
 * Mission: the head, then the stats grid over columns 2 to 4 (370 high), then the confirmed
 * sentences of the long paragraph. Column 2: the client chips and their label, the audiences
 * line, and the founding year once confirmed. Column 3: the number of engagement models (a
 * count of what the site shows), its line, and the bar. Column 4, night: the request line and
 * the door over our turning dithered sphere. No certification badges: none is confirmed.
 */
export function AboutMission() {
  const { mission } = about;
  const chips = clientWallEntries()
    .filter((entry) => entry.logo)
    .slice(0, 5);
  const founded = confirmed(mission.founded.value);
  const models = shown(engagementModels).length;
  const body = resolveText(mission.body);

  return (
    <section
      aria-labelledby={mission.id}
      data-theme="day"
      className={cn(toneClass.day, "pt-24 pb-24 md:pt-30 md:pb-30 lg:pt-[170px] lg:pb-[134px]")}
    >
      <Grain />
      <BlockHead id={mission.id} tone="day" label={mission.label} title={mission.title} blurb={mission.lead} className={column} />

      <div className="mt-10 grid border-y border-day-line md:grid-cols-2 lg:grid-cols-4 lg:h-[370px]">
        <div aria-hidden="true" className="hidden lg:block" />

        <div className="flex flex-col border-b border-day-line md:border-b-0">
          {chips.length > 0 ? (
            <div className="flex h-[70px] items-center gap-4 border-b border-day-line px-5 md:px-6 lg:pl-[45px]">
              <ul className="flex items-center gap-0.5">
                {chips.map((entry, index) => (
                  <li
                    key={entry.name}
                    className={cn(
                      "grid shrink-0 place-items-center overflow-hidden rounded-full bg-day ring-1 ring-day-line",
                      CHIP_SIZES[index % 2],
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element -- hot-linked sample marks, as ClientMarquee */}
                    <img src={entry.logo} alt={entry.name} className="h-1/2 w-3/4 object-contain" />
                  </li>
                ))}
              </ul>
              <span className={mono14}>{mission.clientsLabel}</span>
            </div>
          ) : null}
          <div className="flex flex-1 flex-col justify-between gap-10 px-5 py-[30px] md:px-6 lg:px-[30px] lg:pb-8">
            <p className="max-w-[300px] text-[1.125rem]/[1.35rem] font-medium">{mission.audiences}</p>
            {founded ? (
              <div>
                <p className="text-[3.625rem]/none font-light tracking-[-2px]">{founded}</p>
                <p className="mt-3 max-w-[296px] text-[0.9375rem]/[1.7] font-light tracking-[0.3px] text-on-day/90">
                  {mission.founded.note}
                </p>
              </div>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col border-b border-day-line md:border-b-0">
          <div className="flex flex-1 flex-col justify-between gap-10 px-5 py-[30px] md:px-6 lg:px-[30px]">
            <p className="text-[3.625rem]/none font-light tracking-[-2px]">{models}</p>
            <p className="max-w-[300px] text-[1.125rem]/[1.35rem] font-medium">{mission.modelsText}</p>
          </div>
          <div className="flex h-[70px] items-center justify-center gap-3 border-t border-day-line">
            <svg aria-hidden="true" viewBox="0 0 20 20" className="size-5 fill-none stroke-current" strokeWidth={1.25}>
              <path d="M5 2.5h7l3.5 3.5v11.5H5z M12 2.5V6h3.5 M7.5 10h5 M7.5 13h5" />
            </svg>
            <span className={mono14}>{mission.modelsBar}</span>
          </div>
        </div>

        <div className="relative isolate flex min-h-[370px] flex-col justify-end overflow-hidden bg-night px-5 pb-10 text-on-night md:col-span-2 md:px-6 lg:col-span-1 lg:px-10">
          {/* Our own dithered sphere on a canvas, in the place of the reference's (spec.md section 3). */}
          <AboutSphere />
          <Grain />
          <p data-sphere-stop="" className="max-w-[280px] text-[1.125rem]/[1.35rem] font-medium">{mission.ctaText}</p>
          <div className="mt-5">
            <DoorButton href={mission.cta.href} label={mission.cta.label} />
          </div>
        </div>
      </div>

      {body ? <p className={cn(column, "mt-10 max-w-[700px]", lead)}>{body}</p> : null}
      <Hairlines tone="day" />
    </section>
  );
}

/**
 * "Work with us" (the reference's team grid as a hiring block): the head over columns 1 to 2,
 * the portraits at columns 3 to 4 then 1 to 2 (25% x 420 at 1440, the ratio kept), and the CTA
 * cell at column 3 of row 2. The portraits are decorative sample imagery: no names, no titles.
 */
export function AboutWorkWithUs() {
  const { workWithUs } = about;
  const portraits = pictures(["portrait-1", "portrait-2", "portrait-3", "portrait-4"]);
  const place = ["lg:col-start-3 lg:row-start-1", "lg:col-start-4 lg:row-start-1", "lg:col-start-1 lg:row-start-2", "lg:col-start-2 lg:row-start-2"];

  return (
    <section aria-labelledby={workWithUs.id} data-theme="day" className={cn(toneClass.day, "pt-24 md:pt-30 lg:pt-[170px]")}>
      <Grain />
      <div className="lg:grid lg:grid-cols-4">
        <BlockHead
          id={workWithUs.id}
          tone="day"
          label={workWithUs.label}
          title={workWithUs.title}
          blurb={workWithUs.lead}
          blurbClassName="max-w-[500px]"
          className="px-5 md:px-6 lg:col-span-2 lg:col-start-1 lg:row-start-1 lg:px-10"
        />
        {portraits.length > 0 ? (
          <div className="mt-14 grid md:grid-cols-2 lg:contents">
            {portraits.map((src, index) => (
              <div key={src} className={cn("relative z-20 aspect-[360/420] overflow-hidden", place[index])}>
                {/* eslint-disable-next-line @next/next/no-img-element -- hot-linked sample portraits, plain <img> as MediaSlot does */}
                <img src={src} alt="" loading="lazy" decoding="async" className="size-full object-cover" />
              </div>
            ))}
          </div>
        ) : null}
        <div className="px-5 py-14 md:px-6 lg:col-start-3 lg:row-start-2 lg:px-10 lg:pt-[168px] lg:pb-10">
          <p className={cn("max-w-[280px]", lead)}>{workWithUs.ctaText}</p>
          <div className="mt-5">
            <DoorButton href={workWithUs.cta.href} label={workWithUs.cta.label} tone="day" />
          </div>
        </div>
      </div>
      <Hairlines tone="day" />
    </section>
  );
}
