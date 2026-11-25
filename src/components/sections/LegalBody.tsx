import { Fragment } from "react";
import type { LegalDocument, Link } from "@/content/types";
import { isShown, resolveText } from "@/lib/content";
import { Grid } from "@/components/layout/Grid";
import { Section } from "@/components/layout/Section";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Prose } from "./Prose";

type LegalBodyProps = {
  document: LegalDocument;
  /** aria-label of the table of contents. */
  tocLabel: string;
  /** Shown instead of the body while the document is gated (awaiting counsel). */
  pending: { body: string; link: Link };
};

type ResolvedBlock =
  | { kind: "paragraph"; text: string }
  | { kind: "list"; items: { lead?: string; text: string }[] };

/**
 * Privacy and Terms body (docs/design/pages.md section 10): table of contents
 * from lg, Prose beside it. Unconfirmed segments drop out; a block or section
 * left empty does not render. While the whole document is gated, only the
 * pending note renders. No motion, no CtaBand.
 */
export function LegalBody({ document, tocLabel, pending }: LegalBodyProps) {
  if (!isShown(document)) {
    return (
      <Section>
        <Grid>
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <Prose>
              <p>{pending.body}</p>
            </Prose>
            <ArrowLink href={pending.link.href}>{pending.link.label}</ArrowLink>
          </div>
        </Grid>
      </Section>
    );
  }

  const sections = document.sections
    .map((section) => ({ ...section, blocks: section.blocks.map(resolveBlock).filter(hasContent) }))
    .filter((section) => section.blocks.length > 0);

  return (
    <Section>
      <Grid>
        <nav aria-label={tocLabel} className="hidden lg:col-span-3 lg:block">
          <ul className="flex flex-col gap-3 text-small lg:sticky lg:top-28">
            {sections.map((section) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  className="text-soft transition-colors duration-(--dur-instant) ease-out hover:text-foreground"
                >
                  {section.heading}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Prose className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-5">
          {sections.map((section) => (
            <Fragment key={section.id}>
              <h2 id={section.id} className="scroll-mt-28">
                {section.heading}
              </h2>
              {section.blocks.map((block, index) =>
                block.kind === "paragraph" ? (
                  <p key={index}>{block.text}</p>
                ) : (
                  <ul key={index}>
                    {block.items.map((item) => (
                      <li key={item.text}>
                        {item.lead ? (
                          <>
                            <strong>{item.lead}</strong> {item.text}
                          </>
                        ) : (
                          item.text
                        )}
                      </li>
                    ))}
                  </ul>
                ),
              )}
            </Fragment>
          ))}
        </Prose>
      </Grid>
    </Section>
  );
}

function resolveBlock(block: LegalDocument["sections"][number]["blocks"][number]): ResolvedBlock {
  if (block.kind === "paragraph") return { kind: "paragraph", text: resolveText(block.text) };
  return {
    kind: "list",
    items: block.items
      .map((item) => ({ lead: item.lead, text: resolveText(item.text) }))
      .filter((item) => item.text.length > 0),
  };
}

function hasContent(block: ResolvedBlock): boolean {
  return block.kind === "paragraph" ? block.text.length > 0 : block.items.length > 0;
}
