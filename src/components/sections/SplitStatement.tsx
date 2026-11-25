import type { Link, RichText } from "@/content/types";
import { resolveText } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Grid } from "@/components/layout/Grid";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Eyebrow } from "./Eyebrow";

type SplitStatementProps = {
  /** id of the statement h2; pass the same value to Section `labelledBy`. */
  id: string;
  /** The statement, set in the display face at h2 size. */
  statement: string;
  body: readonly RichText[];
  eyebrow?: string;
  link?: Link;
};

/** A display statement on the left, supporting paragraphs on the right (from lg). */
export function SplitStatement({ id, statement, body, eyebrow, link }: SplitStatementProps) {
  const paragraphs = body.map(resolveText).filter(Boolean);

  return (
    <Grid>
      <div className="col-span-4 md:col-span-8 lg:col-span-7">
        {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
        <h2 id={id} className={cn("max-w-[24ch]", eyebrow && "mt-4")}>
          {statement}
        </h2>
      </div>
      <Reveal className="col-span-4 mt-8 md:col-span-8 lg:col-span-5 lg:col-start-8 lg:mt-0 lg:pt-2">
        <div className="flex max-w-prose flex-col gap-5 text-body text-soft">
          {paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        {link ? (
          <div className="mt-6">
            <ArrowLink href={link.href}>{link.label}</ArrowLink>
          </div>
        ) : null}
      </Reveal>
    </Grid>
  );
}
