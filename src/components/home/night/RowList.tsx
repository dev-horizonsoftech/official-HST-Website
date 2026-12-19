import Link from "next/link";
import type { Link as NavLink } from "@/content/types";
import { indexLabel } from "@/lib/content";
import { cn } from "@/lib/utils";
import { UnconfirmedTag } from "@/components/sections/Unconfirmed";
import { DoorButton } from "../NightHeroMotion";
import { BlockHead, Hairlines, toneClass, type Tone } from "./Block";
import { Grain } from "./Grain";
import { HeadIn } from "./NightMotion";

/**
 * Row hover timing (motion-audit.md section 1): 46% at 66 ms, 92% at 200 ms, done by 330 ms,
 * for the picture, the index colour, the chevron travel and the wash. Reduced motion: no fade.
 */
const ROW_EASE =
  "duration-[330ms] ease-[linear(0,0.46_20%,0.92_60.6%,1)] motion-reduce:transition-none";

export type RowItem = {
  title: string;
  /** Mono kind at x = 390. */
  kind?: string;
  description?: string;
  /** A row with an href is one link with the hover wash and chevron; without, a plain row. */
  href?: string;
  /** Picture faded in over column 1 on hover (lg, linked rows only). */
  picture?: string;
};

export type RowListProps = {
  head: { id: string; label: string; title: string; blurb?: string };
  rows: readonly RowItem[];
  tone?: Tone;
  /** Door button 50 below the last row, at x = 390. */
  cta?: NavLink;
  /** Short mono notes beside the button (already gated by the caller). */
  notes?: readonly { text: string; unconfirmed?: boolean }[];
  /** Shown in place of the rows when there are none; without it the section renders nothing. */
  empty?: string;
};

const ink: Record<Tone, { line: string; soft: string; wash: string; washFocus: string }> = {
  night: {
    line: "border-night-line",
    soft: "text-on-night/85",
    wash: "hover:bg-night-hairline",
    washFocus: "focus-visible:bg-night-hairline",
  },
  day: {
    line: "border-day-line",
    soft: "text-on-day/90",
    wash: "hover:bg-day-hairline",
    washFocus: "focus-visible:bg-day-hairline",
  },
};

const rowGrid =
  "relative grid min-h-24 grid-cols-[auto_1fr_auto] items-center gap-x-4 px-5 py-6 md:px-6 lg:min-h-[190px] lg:grid-cols-4 lg:items-start lg:gap-x-0 lg:p-0";

/**
 * RowList (Home block D, made reusable; pages.md 1.3): the reference's row list. Each row is
 * 190 high and full width under a 1px line: the mono index centred in column 1, the mono kind at
 * x = 390 (34 below the row top), the title at x = 720 (30 below) with its description, and, on
 * linked rows, a double chevron at the right. Hover and keyboard focus (lg and up) wash a linked
 * row, fade its picture in over column 1, turn the index white and move the chevron 27px right.
 */
export function RowList({ head, rows, tone = "day", cta, notes = [], empty }: RowListProps) {
  if (rows.length === 0 && !empty) return null;
  const c = ink[tone];

  return (
    <section
      aria-labelledby={head.id}
      data-theme={tone}
      className={cn(toneClass[tone], "pt-24 pb-24 md:pt-30 md:pb-30 lg:pt-[170px] lg:pb-[170px]")}
    >
      <Grain />
      <BlockHead
        id={head.id}
        tone={tone}
        label={head.label}
        title={head.title}
        blurb={head.blurb}
        className="px-5 md:px-6 lg:ml-[calc(25%+30px)] lg:w-[calc(50%-60px)] lg:px-0"
        spring="quick"
      />
      {rows.length === 0 ? (
        <p
          className={cn(
            "mt-14 border-t border-b px-5 py-10 font-label text-sm/[1.3125rem] md:px-6 lg:mt-[68px] lg:pl-[calc(25%+30px)]",
            c.line,
            c.soft,
          )}
        >
          {empty}
        </p>
      ) : (
        <ul className={cn("mt-14 border-b lg:mt-[68px]", c.line)}>
          {rows.map((row, index) => {
            const picture = row.href ? row.picture : undefined;
            const inner = (
              <>
                {picture ? (
                  // eslint-disable-next-line @next/next/no-img-element -- hot-linked sample picture, plain <img> as MediaSlot does
                  <img
                    src={picture}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      "pointer-events-none absolute inset-y-0 left-px hidden h-full w-[calc(25%-2px)] object-cover opacity-0 transition-opacity lg:block lg:group-hover/row:opacity-100 lg:group-focus-visible/row:opacity-100",
                      ROW_EASE,
                    )}
                  />
                ) : null}
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative self-start font-label text-sm/[1.3125rem] transition-colors lg:grid lg:h-full lg:place-items-center lg:self-stretch lg:text-[1.25rem]/6",
                    picture &&
                      "lg:group-hover/row:text-on-night lg:group-focus-visible/row:text-on-night",
                    ROW_EASE,
                  )}
                >
                  {indexLabel(index + 1)}
                </span>
                <span className="flex flex-col gap-1 lg:contents">
                  <span className={cn("font-label text-sm/[1.3125rem] uppercase lg:pt-10 lg:pl-[30px]", c.soft)}>
                    {row.kind}
                  </span>
                  <span className="flex flex-col lg:col-span-1 lg:pt-[30px]">
                    <span className="text-[1.25rem]/[1.625rem] font-normal tracking-[0.44px] lg:text-[1.375rem]/[1.7875rem]">
                      {row.title}
                    </span>
                    {row.description ? (
                      <span
                        className={cn(
                          "mt-2 max-w-[430px] font-label text-sm/[1.3125rem] lg:mt-[38px] lg:w-[430px] lg:pb-[30px]",
                          c.soft,
                        )}
                      >
                        {row.description}
                      </span>
                    ) : null}
                  </span>
                </span>
                {row.href ? (
                  <span
                    aria-hidden="true"
                    className="justify-self-end lg:col-start-4 lg:self-center lg:pr-[42px]"
                  >
                    <svg
                      viewBox="0 0 20 19"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      className={cn(
                        "h-[19px] w-5 overflow-visible transition-transform lg:group-hover/row:translate-x-[27px] lg:group-focus-visible/row:translate-x-[27px]",
                        ROW_EASE,
                      )}
                    >
                      <path d="M1.5 1.5l8 8-8 8M10.5 1.5l8 8-8 8" />
                    </svg>
                  </span>
                ) : null}
              </>
            );
            return (
              <HeadIn
                as="li"
                spring="quick"
                key={`${index}-${row.title}`}
                className={cn("border-t", c.line)}
              >
                {row.href ? (
                  <Link
                    href={row.href}
                    className={cn(
                      "group/row focus-visible:-outline-offset-4",
                      rowGrid,
                      c.wash,
                      c.washFocus,
                      ROW_EASE,
                      "transition-colors",
                    )}
                  >
                    {inner}
                  </Link>
                ) : (
                  <div className={rowGrid}>{inner}</div>
                )}
              </HeadIn>
            );
          })}
        </ul>
      )}
      {cta || notes.length > 0 ? (
        <div className="mt-[50px] flex flex-col gap-8 px-5 md:px-6 lg:grid lg:grid-cols-4 lg:px-0">
          {cta ? (
            <HeadIn spring="quick" className="lg:col-start-2 lg:pl-[30px]">
              <DoorButton href={cta.href} label={cta.label} tone={tone} />
            </HeadIn>
          ) : null}
          {notes.length > 0 ? (
            <ul
              className={cn(
                "flex max-w-[430px] flex-col gap-2 font-label text-sm/[1.3125rem] lg:col-span-2 lg:col-start-3",
                c.soft,
              )}
            >
              {notes.map((note) => (
                <li key={note.text}>
                  {note.text}
                  {note.unconfirmed ? <UnconfirmedTag className="ml-1" /> : null}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
      <Hairlines tone={tone} />
    </section>
  );
}
