import Link from "next/link";
import type { Link as NavLink } from "@/content/types";
import { cn } from "@/lib/utils";
import { DoorButton, HeroMotionProvider } from "../NightHeroMotion";
import { drawLineClass, drawLinkClass, Hairlines, SectionLabel, toneClass } from "./Block";
import { Grain } from "./Grain";

export type PageHeroProps = {
  /** id for the h1, so the section can be labelled by it. */
  id: string;
  /** Hatch label above the h1. */
  label: string;
  title: string;
  lead?: string;
  /** Mono line under the h1 (Geist Mono 13, on-night): the job detail facts. */
  meta?: string;
  /** Up to two doors: the first filled with the icon left, the second mirrored. */
  doors?: readonly NavLink[];
  /** Optional right-column index of up to four sibling links. */
  index?: { label: string; links: readonly NavLink[] };
};

/**
 * The inner pages' night hero (docs/design/v3/pages.md section 1.2): night with grain and the
 * hairlines, no video (Home alone carries it). 560 high from 1024, 480 at 768, auto with a
 * 420 minimum on phone. Bottom left at x = 40 (20 on phone), 64 from the bottom: the section
 * label, the h1 at 72/76 (40/44 on phone), the lead at 16/27.2 weight 300, max 500, 20 below,
 * the doors 37 below. Optional index at x = 50%, top 170: 24/30 links with the draw underline.
 * Phone order: h1 block, then the index. It pulls up under the fixed night header (main is
 * still padded for the old one) and meets the next block at a hard edge.
 */
export function PageHero({ id, label, title, lead, meta, doors = [], index }: PageHeroProps) {
  const links = index?.links.slice(0, 4) ?? [];
  const [first, second] = doors;

  return (
    <section
      aria-labelledby={id}
      data-theme="night"
      className={cn(
        toneClass.night,
        // At least 420 / 480 / 560 high and growing with a long title (HS-087: a four-line h1 ran
        // under the header in a fixed height); content bottom-anchored, never above top 170.
        "-mt-(--spacing-header-offset) flex min-h-[420px] flex-col justify-end overflow-hidden px-5 pt-30 pb-16 md:min-h-[480px] md:px-6 md:pt-[170px] lg:min-h-[560px] lg:px-10",
      )}
    >
      <Hairlines tone="night" />
      <Grain />

      {/* From lg the index sits at x = 50%, top 170, and the title block stops 64 short of it; below lg the index follows the block. */}
      <div className={cn("relative md:max-w-[700px]", links.length > 0 && "lg:max-w-[calc(50%-64px)]")}>
        <SectionLabel tone="night">{label}</SectionLabel>
        <h1 id={id} className="mt-5 text-[2.5rem]/[2.75rem] font-normal tracking-[-0.03em] md:text-[4.5rem]/[4.75rem]">
          {title}
        </h1>
        {meta ? (
          <p className="mt-4 font-label text-[0.8125rem]/[1.0563rem] tracking-[0.26px] text-on-night">{meta}</p>
        ) : null}
        {lead ? <p className="mt-5 max-w-[500px] text-base/[1.7] font-light">{lead}</p> : null}
        {first ? (
          <HeroMotionProvider>
            <div className="mt-7 flex gap-2 md:mt-[37px] md:gap-3">
              <DoorButton href={first.href} label={first.label} />
              {second ? <DoorButton href={second.href} label={second.label} mirrored /> : null}
            </div>
          </HeroMotionProvider>
        ) : null}
      </div>

      {links.length > 0 && index ? (
        <nav aria-label={index.label} className="mt-12 lg:absolute lg:top-[170px] lg:left-1/2 lg:mt-0">
          <ul className="flex flex-col gap-3">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={cn(drawLinkClass, "text-2xl/[1.875rem] font-normal")}>
                  <span className={drawLineClass}>{link.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </section>
  );
}
