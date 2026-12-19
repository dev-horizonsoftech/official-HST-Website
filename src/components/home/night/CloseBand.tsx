import type { Link as NavLink } from "@/content/types";
import { cn } from "@/lib/utils";
import { DoorButton } from "../NightHeroMotion";
import { BlockHead, Hairlines, toneClass } from "./Block";
import { Grain } from "./Grain";
import { HeadIn, SectionVideo } from "./NightMotion";

export type CloseBandProps = {
  head: { id: string; label: string; title: string; blurb?: string };
  /** Up to two doors: the first filled with the icon left, the second mirrored. */
  doors?: readonly NavLink[];
  /** Loop behind the band (Home only); without it, the plain night band with grain. */
  video?: string | null;
};

/**
 * CloseBand (Home block F, made reusable; pages.md 1.3), night: the reference's S14 band, 626
 * high. The optional loop in a box from x = -60, 1560 wide, under `contrast(1.39) grayscale(1)`
 * at opacity 0.6 with the bottom fade mask; grain and hairlines above. The head at x = 390 (h2
 * 490 wide), then the doors at top 404.
 */
export function CloseBand({ head, doors = [], video }: CloseBandProps) {
  const [first, second] = doors;

  return (
    <section
      aria-labelledby={head.id}
      data-theme="night"
      className={cn(
        toneClass.night,
        "overflow-hidden pt-24 pb-24 md:pt-30 md:pb-30 lg:min-h-[626px] lg:pt-[170px] lg:pb-[120px]",
      )}
    >
      {video ? (
        <div
          aria-hidden="true"
          className="absolute inset-y-0 -left-[60px] -z-20 w-[calc(100%+120px)] opacity-60 [filter:contrast(1.39)_grayscale(1)] [-webkit-mask-image:linear-gradient(0deg,transparent_8.66%,black_51.81%)] [mask-image:linear-gradient(0deg,transparent_8.66%,black_51.81%)]"
        >
          <SectionVideo src={video} />
        </div>
      ) : null}
      <Grain />
      <div className="px-5 md:px-6 lg:ml-[calc(25%+30px)] lg:w-[calc(50%-60px)] lg:px-0">
        <BlockHead
          id={head.id}
          tone="night"
          label={head.label}
          title={head.title}
          blurb={head.blurb}
          titleClassName="max-w-[490px]"
        />
        {first ? (
          <HeadIn delay={0.3}>
            <div className="mt-[30px] flex gap-2 md:gap-3">
              <DoorButton href={first.href} label={first.label} />
              {second ? (
                <DoorButton href={second.href} label={second.label} mirrored />
              ) : null}
            </div>
          </HeadIn>
        ) : null}
      </div>
      <Hairlines tone="night" />
    </section>
  );
}
