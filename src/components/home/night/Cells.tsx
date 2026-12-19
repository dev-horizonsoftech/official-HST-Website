import Link from "next/link";
import type { ComponentType } from "react";
import type { Link as NavLink } from "@/content/types";
import { cn } from "@/lib/utils";
import { BlockHead, drawLineClass, drawLinkClass, Hairlines, toneClass, type Tone } from "./Block";
import { Grain } from "./Grain";
import { Statement, STATEMENT_NO_SCRIPT, type StatementProps } from "./Statement";

export type CellItem = {
  /** Mono label over the title. */
  label?: string;
  title: string;
  body?: string;
  /** Resolved links (gated ones already swapped for their fallback). */
  links?: readonly NavLink[];
  /** Optional drawing in the dotted panel (one of `Illustrations`). No panel without it. */
  art?: ComponentType<{ className?: string }>;
};

export type CellsProps = {
  /** Section head: the hatch label, h2 and blurb. Ignored when `statement` is given. */
  head?: { id: string; label: string; title: string; blurb?: string };
  /** Night only: the scroll-filled statement as the head, as Home's block A. */
  statement?: StatementProps;
  tone?: Tone;
  /** Columns from lg (2 from md for 3 and 4). */
  columns?: 2 | 3 | 4;
  cells: readonly CellItem[];
  /** "panel" (default): drawing 220 wide in a 304 panel; "small": 120 wide in a 200 panel (the models outside Home). */
  artSize?: "panel" | "small";
};

const gridClass: Record<2 | 3 | 4, string> = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
  4: "md:grid-cols-2 lg:grid-cols-4",
};

const ink: Record<Tone, { dots: string; label: string; body: string; line: string }> = {
  night: {
    dots: "bg-[radial-gradient(circle,var(--color-night-dot)_1px,transparent_1.5px)]",
    label: "text-on-night",
    body: "text-on-night/85",
    line: "border-night-hairline",
  },
  day: {
    dots: "bg-[radial-gradient(circle,var(--color-day-line)_1px,transparent_1.5px)]",
    label: "text-on-day",
    body: "text-on-day/90",
    line: "border-day-hairline",
  },
};

/**
 * Cells (Home block A's doors, made reusable; pages.md 1.3): a head (the statement on night, or
 * the BlockHead) then 2, 3 or 4 cells under a hairline: the optional dotted panel (inset 36, 304
 * high) with its drawing, the mono label and title 32 below, the body, then the cell's links.
 * Renders nothing without cells.
 */
export function Cells({ head, statement, tone = "night", columns = 2, cells, artSize = "panel" }: CellsProps) {
  if (cells.length === 0) return null;
  const c = ink[tone];
  const labelledBy = statement?.id ?? head?.id;

  return (
    <section
      aria-labelledby={labelledBy}
      data-theme={tone}
      className={cn(
        toneClass[tone],
        statement ? "pt-24 md:pt-[195px]" : "pt-24 md:pt-30 lg:pt-[170px]",
      )}
    >
      {statement ? (
        <noscript>
          <style>{STATEMENT_NO_SCRIPT}</style>
        </noscript>
      ) : null}
      <Grain />
      {statement ? (
        <Statement {...statement} />
      ) : head ? (
        <BlockHead
          id={head.id}
          tone={tone}
          label={head.label}
          title={head.title}
          blurb={head.blurb}
          className="px-5 md:px-6 lg:ml-[calc(25%+30px)] lg:w-[calc(50%-60px)] lg:px-0"
        />
      ) : null}
      <ul className={cn("grid", statement ? "mt-10" : "mt-14 lg:mt-[68px]", gridClass[columns])}>
        {cells.map((cell) => {
          const Art = cell.art;
          const links = cell.links ?? [];
          return (
            <li key={cell.title} className={cn("border-t pb-14 md:pb-12", c.line)}>
              {Art ? (
                <div
                  className={cn(
                    "mx-5 mt-5 grid place-items-center bg-[length:12px_12px] md:mx-9 md:mt-9",
                    artSize === "small" ? "h-[200px]" : "h-60 md:h-[304px]",
                    c.dots,
                  )}
                >
                  <Art
                    className={
                      artSize === "small"
                        ? "max-h-[160px] w-[120px]"
                        : "max-h-[200px] w-[180px] md:max-h-none md:w-[220px]"
                    }
                  />
                </div>
              ) : null}
              <div className="px-5 md:px-10">
                {cell.label ? (
                  <p
                    className={cn(
                      "mt-8 font-label text-[0.8125rem]/[1.0563rem] tracking-[0.26px] uppercase",
                      c.label,
                    )}
                  >
                    {cell.label}
                  </p>
                ) : null}
                <h3
                  className={cn(
                    "font-label text-[1.125rem]/[1.4625rem] font-medium tracking-[0.36px]",
                    cell.label ? "mt-3" : "mt-8",
                  )}
                >
                  {cell.title}
                </h3>
                {cell.body ? (
                  <p
                    className={cn(
                      "mt-6 max-w-[440px] text-[0.9375rem]/[1.5938rem] font-light tracking-[0.3px]",
                      c.body,
                    )}
                  >
                    {cell.body}
                  </p>
                ) : null}
                {links.length > 0 ? (
                  <ul className="mt-8 flex flex-col gap-2">
                    {links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className={cn(drawLinkClass, "text-[0.9375rem]/[1.5938rem] font-light")}
                        >
                          <span className={drawLineClass}>{link.label}</span>
                          <span aria-hidden="true" className="ml-1.5 inline-block text-[0.8125rem]">
                            ↗
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
      <Hairlines tone={tone} />
    </section>
  );
}
