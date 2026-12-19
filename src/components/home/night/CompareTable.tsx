import { cn } from "@/lib/utils";
import { BlockHead, Hairlines, toneClass } from "./Block";
import { Grain } from "./Grain";

export type CompareTableProps = {
  head: { id: string; label: string; title: string; blurb?: string };
  /** Table caption (screen readers). */
  caption: string;
  /** Header of the row-label column (screen readers). */
  rowHeader: string;
  /** One per model, in column order. Three fills the 4-column grid exactly. */
  columns: readonly { key: string; label: string }[];
  /** Confirmed rows only; `cells` follows `columns`. */
  rows: readonly { label: string; cells: readonly string[] }[];
};

const labelClass = "font-label text-[0.8125rem]/[1.0563rem] tracking-[0.26px] uppercase";

/**
 * CompareTable (NEW; pages.md 1.7), day with grain: the head at x = 390, then the table on the
 * 4-column grid, the row label in column 1 and one model per column, a day line between rows
 * and the hairlines between columns. Phone: each row as a list of model and value. Renders
 * nothing without rows.
 */
export function CompareTable({ head, caption, rowHeader, columns, rows }: CompareTableProps) {
  if (rows.length === 0 || columns.length === 0) return null;

  return (
    <section
      aria-labelledby={head.id}
      data-theme="day"
      className={cn(toneClass.day, "pt-24 pb-24 md:pt-30 md:pb-30 lg:pt-[170px] lg:pb-[170px]")}
    >
      <Grain />
      <BlockHead
        id={head.id}
        tone="day"
        label={head.label}
        title={head.title}
        blurb={head.blurb}
        className="px-5 md:px-6 lg:ml-[calc(25%+30px)] lg:w-[calc(50%-60px)] lg:px-0"
      />
      <table className="mt-14 hidden w-full table-fixed border-b border-day-line md:table lg:mt-[68px]">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-t border-day-line">
            <th scope="col" className="w-1/4 px-6 py-6 text-left lg:px-10">
              <span className="sr-only">{rowHeader}</span>
            </th>
            {columns.map((column) => (
              <th
                key={column.key}
                scope="col"
                className="px-6 py-6 text-left align-top font-label text-[1.125rem]/[1.4625rem] font-medium tracking-[0.36px] lg:px-[30px]"
              >
                {column.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.label} className="border-t border-day-line">
              <th
                scope="row"
                className={cn("px-6 py-[30px] text-left align-top text-on-day/90 lg:px-10", labelClass)}
              >
                {row.label}
              </th>
              {row.cells.map((cell, index) => (
                <td
                  key={columns[index]?.key ?? index}
                  className="px-6 py-[30px] align-top text-base/[1.7] font-light tracking-[0.32px] lg:px-[30px]"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <ul className="mt-14 border-b border-day-line md:hidden">
        {rows.map((row) => (
          <li key={row.label} className="border-t border-day-line px-5 py-6">
            <p className={cn("text-on-day/90", labelClass)}>{row.label}</p>
            <dl className="mt-4 flex flex-col gap-4">
              {row.cells.map((cell, index) => (
                <div key={columns[index]?.key ?? index}>
                  <dt className="font-label text-[0.9375rem]/5 font-medium">{columns[index]?.label}</dt>
                  <dd className="mt-1 text-base/[1.7] font-light">{cell}</dd>
                </div>
              ))}
            </dl>
          </li>
        ))}
      </ul>
      <Hairlines tone="day" />
    </section>
  );
}
