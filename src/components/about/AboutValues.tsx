import type { CSSProperties } from "react";
import { BadgeCheck, CircleDashed, CircleSlash, MessageSquareText, Reply, type LucideIcon } from "lucide-react";
import { about } from "@/content/about";
import { aboutValues, valueIcon, type ValueIcon } from "@/content/aboutPeople";
import { isUnconfirmed, revealed, revealFact } from "@/lib/content";
import { Container } from "@/components/layout/Container";
import { RichTextView, UnconfirmedTag } from "@/components/sections";
import { TextReveal } from "@/components/motion/TextReveal";
import { TwoToneHeading } from "@/components/home/TwoToneHeading";
import { PillChip } from "@/components/ui/pill-chip";

const icons: Record<ValueIcon, LucideIcon> = {
  facts: MessageSquareText,
  reply: Reply,
  real: BadgeCheck,
  honest: CircleSlash,
};

/**
 * About, section 3 (HS-052): reference A's "What we value." block, measured live.
 * 1440: padding 120 0; 80px h2; 80 below, four 323x280 ink cards (radius 30,
 * padding 30, gap 10) with a 23px line icon top left and, bottom aligned, a 15px
 * weight-700 title and a 13px line at 75% white (253 wide); 80 below, a chip at the
 * left and, from x 403, a 30px statement (600 wide) with a 17px grey paragraph
 * (500 wide) 30 below. 390: padding 60, 35px h2, cards stacked 350 wide, chip then
 * a 20px statement and the paragraph in one column.
 *
 * Every principle carries a confirm note, so in production the whole block is
 * hidden until one is confirmed; review mode shows them all.
 */
export function AboutValues() {
  const { principles } = about;
  const items = revealed(principles.items);
  if (items.length === 0) return null;

  const { philosophy } = aboutValues;
  const paragraph = revealFact(philosophy.paragraph);
  const headingId = `${principles.id}-heading`;

  return (
    <section id={principles.id} aria-labelledby={headingId} className="py-section-sm lg:py-section">
      <Container>
        <TextReveal id={headingId} text={principles.heading} className="max-w-212.5 text-h2" />

        <ul data-reveal="group" className="mt-7.5 grid gap-2.5 md:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {items.map((item, index) => {
            const Icon = icons[valueIcon(item.title)];
            return (
              <li
                key={item.title}
                data-reveal-item=""
                style={{ "--i": index } as CSSProperties}
                className="flex h-70 flex-col justify-between rounded-lg bg-ink p-7.5 text-tile"
              >
                <Icon aria-hidden="true" className="size-5.75" strokeWidth={1.5} />
                <div>
                  <h3 className="text-body font-bold">
                    {item.title}
                    {isUnconfirmed(item) ? <UnconfirmedTag className="ml-2" /> : null}
                  </h3>
                  <p className="mt-4.25 text-small lg:max-w-63.25 text-on-dark-soft">
                    <RichTextView text={item.body} />
                  </p>
                </div>
              </li>
            );
          })}
        </ul>

        <div className="mt-12.5 grid gap-3.75 lg:mt-20 lg:grid-cols-[333fr_977fr] lg:gap-2.5">
          <div>
            <PillChip tone="tile" className="h-7.25 gap-1.75 bg-cream py-0.5 pr-3 pl-0.5">
              <span aria-hidden="true" className="grid size-6.25 place-items-center rounded-full bg-white">
                <CircleDashed className="size-4.25" strokeWidth={1.5} />
              </span>
              {philosophy.chip}
            </PillChip>
          </div>
          <div>
            <TwoToneHeading as="p" text={{ lead: philosophy.statement }} className="max-w-150 text-h4 lg:text-h3" />
            {paragraph ? (
              <p data-reveal="up" className="mt-5 max-w-125 text-body text-grey lg:mt-7.5 lg:text-lead">
                {paragraph.value}
                {paragraph.unconfirmed ? <UnconfirmedTag className="ml-2" /> : null}
              </p>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
