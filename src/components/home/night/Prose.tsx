import { Fragment, type ReactNode } from "react";
import Link from "next/link";
import type { LegalSection, Link as NavLink } from "@/content/types";
import { resolveText } from "@/lib/content";
import { cn } from "@/lib/utils";
import { drawLineClass, drawLinkClass, Hairlines, Hatch, toneClass } from "./Block";
import { Grain } from "./Grain";

export type ProseBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "subheading"; text: string }
  | { kind: "list"; items: readonly { lead?: string; text: string }[] };

export type ProseSection = {
  id: string;
  heading: string;
  blocks: readonly ProseBlock[];
  /** Phrases in this section's paragraphs and list items to link, each where it first occurs. */
  links?: readonly NavLink[];
};

export type ProseProps = {
  /** Accessible name of the section and of its contents list. */
  label: string;
  sections: readonly ProseSection[];
  /** Mono line at the top of the body ("Last updated ..."), already resolved. */
  updated?: string;
  /** Replaces the contents list in column 1 (the job page's FactRail). */
  aside?: ReactNode;
};

/** Legal sections with their rich text resolved; unconfirmed text drops out, empty blocks and sections go. */
export function proseSections(sections: readonly LegalSection[]): ProseSection[] {
  return sections
    .map((section) => ({
      id: section.id,
      heading: section.heading,
      links: section.links,
      blocks: section.blocks
        .map((block): ProseBlock =>
          block.kind === "paragraph"
            ? { kind: "paragraph", text: resolveText(block.text) }
            : {
                kind: "list",
                items: block.items
                  .map((item) => ({ lead: item.lead, text: resolveText(item.text) }))
                  .filter((item) => item.text.length > 0),
              },
        )
        .filter((block) => (block.kind === "list" ? block.items.length > 0 : block.text.length > 0)),
    }))
    .filter((section) => section.blocks.length > 0);
}

/** Inline link (pages.md section 4): on-day, 1px underline 3px below, 2px on hover and focus; external links get a trailing arrow and open in the same tab. */
const inlineLinkClass =
  "text-on-day underline decoration-1 underline-offset-3 hover:decoration-2 focus-visible:decoration-2";

/** The text with each link's phrase, at its first occurrence, turned into that link. */
function linked(text: string, links: readonly NavLink[] = []): ReactNode {
  const hits = links
    .map((link) => ({ link, at: text.indexOf(link.label) }))
    .filter((hit) => hit.at >= 0)
    .sort((a, b) => a.at - b.at);
  if (hits.length === 0) return text;
  const parts: ReactNode[] = [];
  let from = 0;
  for (const { link, at } of hits) {
    if (at < from) continue;
    parts.push(text.slice(from, at));
    const external = /^https?:/.test(link.href);
    parts.push(
      external ? (
        <a key={at} href={link.href} className={inlineLinkClass}>
          {link.label}
          <span aria-hidden="true"> ↗</span>
        </a>
      ) : (
        <Link key={at} href={link.href} className={inlineLinkClass}>
          {link.label}
        </Link>
      ),
    );
    from = at + link.label.length;
  }
  parts.push(text.slice(from));
  return parts;
}

/**
 * Prose (NEW; pages.md 1.4), day with grain and the hairlines: long-form text for the legal
 * pages and the job detail. Column 1 holds a sticky contents list (mono 13, weight 300) from lg,
 * or the `aside`. The body sits at x = 390, 660 wide at 1440 and never past a 700 measure: h2
 * 32/38, h3 20/26, body 16/27.2 weight 300 in on-day, lists with the hatch mark as the bullet.
 * No motion. Renders nothing without sections.
 */
export function Prose({ label, sections, updated, aside }: ProseProps) {
  if (sections.length === 0) return null;

  return (
    <section
      aria-label={label}
      data-theme="day"
      className={cn(toneClass.day, "pt-24 pb-24 md:pt-30 md:pb-30 lg:pt-[170px] lg:pb-[170px]")}
    >
      <Grain />
      <div className="lg:grid lg:grid-cols-4">
        {aside ?? (
          <nav aria-label={label} className="hidden lg:block lg:px-10">
            <ul className="flex flex-col gap-3 font-label text-[0.8125rem]/[1.0563rem] font-light tracking-[0.26px] text-on-day/90 lg:sticky lg:top-28">
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className={cn(drawLinkClass, "hover:text-on-day")}>
                    <span className={drawLineClass}>{section.heading}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div className="px-5 md:px-6 lg:col-span-2 lg:col-start-2 lg:px-[30px]">
          <div className="max-w-[700px] text-on-day">
            {updated ? (
              <p className="mb-12 font-label text-[0.8125rem]/[1.0563rem] tracking-[0.26px] text-on-day/90 uppercase">
                {updated}
              </p>
            ) : null}
            {sections.map((section, index) => (
              <Fragment key={section.id}>
                <h2
                  id={section.id}
                  className={cn(
                    "scroll-mt-28 font-sans text-[2rem]/[2.375rem] font-normal tracking-[-0.03em]",
                    index > 0 && "mt-16",
                  )}
                >
                  {section.heading}
                </h2>
                {section.blocks.map((block, b) => {
                  if (block.kind === "subheading") {
                    return (
                      <h3 key={b} className="mt-10 text-[1.25rem]/[1.625rem] font-normal">
                        {block.text}
                      </h3>
                    );
                  }
                  if (block.kind === "paragraph") {
                    return (
                      <p key={b} className="mt-5 text-base/[1.7] font-light tracking-[0.32px]">
                        {linked(block.text, section.links)}
                      </p>
                    );
                  }
                  return (
                    <ul key={b} className="mt-5 flex flex-col gap-3">
                      {block.items.map((item) => (
                        <li
                          key={item.text}
                          className="flex gap-4 text-base/[1.7] font-light tracking-[0.32px]"
                        >
                          <Hatch className="mt-2" />
                          <span>
                            {item.lead ? <strong className="font-normal">{item.lead}</strong> : null}
                            {item.lead ? " " : null}
                            {linked(item.text, section.links)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  );
                })}
              </Fragment>
            ))}
          </div>
        </div>
      </div>
      <Hairlines tone="day" />
    </section>
  );
}
