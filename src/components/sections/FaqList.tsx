import { ChevronDown } from "lucide-react";
import type { FaqItem } from "@/content/types";
import { resolveText, shown } from "@/lib/content";

type FaqListProps = {
  /** Prefix for item ids (`${id}-1` ...). */
  id: string;
  items: readonly FaqItem[];
};

/**
 * Questions and answers on native <details>/<summary>: no JavaScript, keyboard
 * and screen-reader support built in. Items with a `confirm` note are dropped.
 */
export function FaqList({ id, items }: FaqListProps) {
  const visible = shown(items);
  if (visible.length === 0) return null;

  return (
    <div id={id}>
      {visible.map((item, index) => (
        <details key={item.question} id={`${id}-${index + 1}`} className="group border-t border-border last:border-b">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 [&::-webkit-details-marker]:hidden">
            <h3 className="text-h4">{item.question}</h3>
            <ChevronDown
              aria-hidden="true"
              focusable="false"
              size={20}
              strokeWidth={1.5}
              data-motion="transform"
              className="shrink-0 text-soft transition-transform duration-(--dur-fast) ease-out group-open:rotate-180"
            />
          </summary>
          <p className="max-w-prose pb-6 text-soft">{resolveText(item.answer)}</p>
        </details>
      ))}
    </div>
  );
}
