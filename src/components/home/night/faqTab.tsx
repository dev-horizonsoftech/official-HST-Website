import Link from "next/link";
import type { FaqItem } from "@/content/types";
import { resolveText, shown } from "@/lib/content";
import type { FaqTab } from "../FaqTabs";

/**
 * One FaqSplit tab through the strict gate: unconfirmed items and sentences never render, in
 * any mode (the night blocks cannot tag them). Items left without an answer drop out.
 */
export function strictFaqTab(key: string, label: string, items: readonly FaqItem[], limit?: number): FaqTab {
  return {
    key,
    label,
    items: shown(items)
      .map((item) => ({ item, answer: resolveText(item.answer) }))
      .filter(({ answer }) => answer.length > 0)
      .slice(0, limit)
      .map(({ item, answer }) => ({
        question: item.question,
        answer: (
          <>
            {answer}
            {item.link ? (
              <>
                {" "}
                <Link href={item.link.href} className="underline underline-offset-4">
                  {item.link.label}
                </Link>
              </>
            ) : null}
          </>
        ),
      })),
  };
}
