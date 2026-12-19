import Link from "next/link";
import type { ComponentType } from "react";
import type { Link as NavLink } from "@/content/types";
import { cn } from "@/lib/utils";
import {
  BlockHead,
  drawLineClass,
  drawLinkClass,
  Hairlines,
  toneClass,
} from "./Block";
import { Grain } from "./Grain";
import { HeadIn, SectionVideo } from "./NightMotion";

export type ModelsSplitItem = {
  key: string;
  title: string;
  body: string;
  link?: NavLink;
  /** Icon drawing over the title (one of `Illustrations`). */
  art?: ComponentType;
};

export type ModelsSplitProps = {
  head: { id: string; label: string; title: string; blurb?: string };
  items: readonly ModelsSplitItem[];
  /** Loop for the left half; without it, a night-2 panel with grain. */
  video?: string | null;
};

/**
 * ModelsSplit (Home block B, made reusable; pages.md 1.3), day: the reference's S8 split. Left
 * half, full height: the loop under `contrast(1.39) grayscale(1)` (a night-2 panel when there is
 * none). Right half: the head at x = 760, then the items in two columns at x = 760 and 1120:
 * the drawing, the mono title, the one-line body and the link. Phone: the loop on top.
 */
export function ModelsSplit({ head, items, video }: ModelsSplitProps) {
  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby={head.id}
      data-theme="day"
      className={cn(toneClass.day, "lg:min-h-[1181px]")}
    >
      <Grain />
      <div className="relative isolate aspect-[1920/1205] max-h-[440px] w-full overflow-hidden bg-night-2 lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:max-h-none lg:w-1/2">
        {video ? (
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-20 [filter:contrast(1.39)_grayscale(1)]"
          >
            <SectionVideo src={video} />
          </div>
        ) : null}
      </div>

      <div className="px-5 pt-24 pb-24 md:px-6 md:pt-30 md:pb-30 lg:ml-[calc(50%+40px)] lg:px-0 lg:pt-[170px] lg:pr-10 lg:pb-[170px]">
        <BlockHead
          id={head.id}
          tone="day"
          label={head.label}
          title={head.title}
          blurb={head.blurb}
        />
        {/* lg: cells 360 wide, at least 289 high, across the right half; a day hairline over each row
            and under the last (reference S8, measured: first line at blurb bottom + 35, rows 289). A lone
            last cell spans the row so its line runs the full half. */}
        <ol className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:mt-[35px] lg:-mr-10 lg:-ml-10 lg:gap-0 lg:border-b lg:border-day-hairline">
          {items.map((item, index) => {
            const Art = item.art;
            return (
              <HeadIn
                as="li"
                key={item.key}
                delay={(index % 2) * 0.1}
                className="lg:min-h-[289px] lg:border-t lg:border-day-hairline lg:px-10 lg:pt-[31px] lg:pb-6 lg:last:odd:col-span-2"
              >
                <div className="flex h-[68px] items-end lg:items-center">
                  {Art ? <Art /> : null}
                </div>
                <h3 className="mt-8 font-label text-[1.125rem]/[1.4625rem] font-medium tracking-[0.36px] lg:mt-10">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-[280px] text-[0.9375rem]/[1.5938rem] font-light tracking-[0.3px] text-on-day/90">
                  {item.body}
                </p>
                {item.link ? (
                  <Link
                    href={item.link.href}
                    className={cn(
                      drawLinkClass,
                      "mt-5 text-[0.9375rem]/[1.5938rem] font-light",
                    )}
                  >
                    <span className={drawLineClass}>{item.link.label}</span>
                    <span
                      aria-hidden="true"
                      className="ml-1.5 inline-block text-[0.8125rem]"
                    >
                      ↗
                    </span>
                  </Link>
                ) : null}
              </HeadIn>
            );
          })}
        </ol>
      </div>
      <Hairlines tone="day" />
    </section>
  );
}
