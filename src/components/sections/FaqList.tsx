import { Plus } from "lucide-react";
import type { FaqItem, Link } from "@/content/types";
import { isUnconfirmed, revealed } from "@/lib/content";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { RichTextView } from "./RichTextView";
import { UnconfirmedTag } from "./Unconfirmed";

type FaqListProps = {
  /** Prefix for item ids (`${id}-1` ...). */
  id: string;
  /** Question at most 90 characters, answer at most 400. Items with `confirm` are dropped. */
  items: readonly FaqItem[];
};

/**
 * Questions and answers on native <details>/<summary> (components.md G7): no
 * JavaScript, Enter and Space toggle, screen-reader state built in. The plus
 * turns into a cross and the answer fades in; no height animation.
 */
export function FaqList({ id, items }: FaqListProps) {
  const visible = revealed(items);
  if (visible.length === 0) return null;

  return (
    <div id={id} className="border-t-2 border-rule">
      {visible.map((item, index) => (
        <details key={item.question} id={`${id}-${index + 1}`} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="text-h4">
              {item.question}
              {isUnconfirmed(item) ? (
                <>
                  {" "}
                  <UnconfirmedTag />
                </>
              ) : null}
            </h3>
            <span
              aria-hidden="true"
              className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-input text-foreground"
            >
              <Plus
                focusable="false"
                size={16}
                strokeWidth={1.5}
                data-motion="transform"
                className="transition-transform duration-(--dur-fast) ease-snap group-open:rotate-45"
              />
            </span>
          </summary>
          <p className="max-w-prose pr-12 pb-6 text-soft group-open:animate-[hs-fade-in_var(--dur-fast)_var(--ease-out)_both]">
            <RichTextView text={item.answer} />
          </p>
          {item.link ? (
            <div className="-mt-3 pb-6">
              <ArrowLink href={item.link.href}>{item.link.label}</ArrowLink>
            </div>
          ) : null}
        </details>
      ))}
    </div>
  );
}

type FaqSectionProps = FaqListProps & {
  /** id of the intro h2 (pass it to Section `labelledBy`). */
  headingId: string;
  /** At most 40 characters. */
  title: string;
  /** At most 160 characters. */
  lead?: string;
  action?: Link;
};

/** FAQ "split" layout: intro in lg cols 1-4, list in cols 6-12. Renders nothing when no item is confirmed. */
export function FaqSection({ id, items, headingId, title, lead, action }: FaqSectionProps) {
  if (revealed(items).length === 0) return null;
  return (
    <div className="grid grid-cols-4 gap-x-4 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:gap-x-8">
      <div className="col-span-4 md:col-span-8 lg:col-span-4">
        <h2 id={headingId} className="max-w-[16ch]">
          {title}
        </h2>
        {lead ? <p className="mt-5 max-w-measure text-lead text-soft">{lead}</p> : null}
        {action ? (
          <ButtonLink href={action.href} variant="secondary" arrow className="mt-8">
            {action.label}
          </ButtonLink>
        ) : null}
      </div>
      <div className="col-span-4 mt-12 md:col-span-8 lg:col-span-7 lg:col-start-6 lg:mt-0">
        <FaqList id={id} items={items} />
      </div>
    </div>
  );
}
