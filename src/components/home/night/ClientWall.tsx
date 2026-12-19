import type { WallEntry } from "@/lib/clients";
import { cn } from "@/lib/utils";
import { BlockHead, Hairlines, toneClass } from "./Block";
import { ClientMarquee } from "./ClientMarquee";
import { Grain } from "./Grain";

export type ClientWallProps = {
  head: { id: string; label: string; title: string; blurb?: string };
  /** Entries through the strict gate (`clientWallEntries`); none renders nothing. */
  entries: readonly WallEntry[];
  listLabel: string;
  unconfirmedLabel: string;
  pause: { pause: string; play: string };
  /** "band" (Home, after the statement) or "full" (About: more room around it). */
  size?: "band" | "full";
};

/**
 * ClientWall (NEW, sponsor 2026-12-19), night: the head at x = 390, the pause control at the
 * right, then the client marks in two endless rows moving in opposite directions (see
 * ClientMarquee). Renders nothing without entries, so in production it is absent until enough
 * clients are confirmed with their official marks.
 */
export function ClientWall({ head, entries, listLabel, unconfirmedLabel, pause, size = "band" }: ClientWallProps) {
  if (entries.length === 0) return null;
  const half = Math.ceil(entries.length / 2);
  const rows = entries.length > 3 ? [entries.slice(0, half), entries.slice(half)] : [entries];

  return (
    <section
      aria-labelledby={head.id}
      data-theme="night"
      className={cn(
        toneClass.night,
        size === "full" ? "pt-24 pb-24 md:pt-30 md:pb-30 lg:pt-[170px] lg:pb-[170px]" : "pt-24 pb-24 md:pt-30 md:pb-30",
      )}
    >
      <Grain />
      <BlockHead
        id={head.id}
        tone="night"
        label={head.label}
        title={head.title}
        blurb={head.blurb}
        className="px-5 md:px-6 lg:ml-[calc(25%+30px)] lg:w-[calc(50%-60px)] lg:px-0"
      />
      {/* The label row is 22.5 high, so a head without a blurb ends on a half pixel; the band takes
          it back here so it is a whole number of pixels tall and nothing below it moves sub-pixel. */}
      <div className={head.blurb ? "mt-10 lg:mt-14" : "mt-[39.5px] lg:mt-[55.5px]"}>
        <ClientMarquee rows={rows} listLabel={listLabel} unconfirmedLabel={unconfirmedLabel} pause={pause} />
      </div>
      <Hairlines tone="night" />
    </section>
  );
}
