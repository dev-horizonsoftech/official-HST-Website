import type { TitledItem } from "@/content/types";
import { indexLabel, isUnconfirmed, revealed } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowLink } from "@/components/ui/arrow-link";
import { IndexNumeral } from "./Eyebrow";
import { RichTextView } from "./RichTextView";
import { UnconfirmedTag } from "./Unconfirmed";

type FeatureListProps = {
  items: readonly TitledItem[];
  columns: 2 | 3;
  numbered?: boolean;
};

const columnClass = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-2 lg:grid-cols-3",
} as const;

/**
 * Titled items in 1 / 2 / (2|3) columns: outcomes, principles, engagement
 * models. Items with a `confirm` note are dropped (shown with a tag in review
 * mode); renders nothing if none remain.
 */
export function FeatureList({ items, columns, numbered = false }: FeatureListProps) {
  const visible = revealed(items);
  if (visible.length === 0) return null;

  return (
    <Reveal as="ul" stagger className={cn("grid grid-cols-1 gap-x-8 gap-y-10", columnClass[columns])}>
      {visible.map((item, index) => (
        <div key={item.title}>
          {numbered ? <IndexNumeral>{indexLabel(index + 1)}</IndexNumeral> : null}
          {isUnconfirmed(item) ? <UnconfirmedTag className={cn(numbered && "mt-4")} /> : null}
          <h3 className={cn((numbered || isUnconfirmed(item)) && "mt-4")}>{item.title}</h3>
          <p className="mt-3 max-w-prose text-soft">
            <RichTextView text={item.body} />
          </p>
          {item.link ? (
            <div className="mt-4">
              <ArrowLink href={item.link.href}>{item.link.label}</ArrowLink>
            </div>
          ) : null}
        </div>
      ))}
    </Reveal>
  );
}
