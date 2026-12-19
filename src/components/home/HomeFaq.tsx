import Link from "next/link";
import { Mail } from "lucide-react";
import { company } from "@/content/company";
import { hireTalentOverview } from "@/content/hireTalent";
import { home } from "@/content/home";
import { jobSeekers } from "@/content/jobSeekers";
import type { FaqItem } from "@/content/types";
import { isUnconfirmed, revealed, revealFact, reviewParts } from "@/lib/content";
import { RichTextView } from "@/components/sections/RichTextView";
import { UnconfirmedTag } from "@/components/sections/Unconfirmed";
import { FaqTabs, type FaqTab } from "./FaqTabs";

/** Visible items with a non-empty answer, first `limit`, answers rendered on the server. */
export function faqItems(source: readonly FaqItem[], limit: number): FaqTab["items"] {
  return revealed(source)
    .filter((item) => reviewParts(item.answer).length > 0)
    .slice(0, limit)
    .map((item) => ({
      question: item.question,
      answer: (
        <>
          <RichTextView text={item.answer} />
          {isUnconfirmed(item) ? <UnconfirmedTag className="ml-1" /> : null}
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
    }));
}

/** The Home FAQ tabs (employers, job seekers) with at least one visible item each. */
export function homeFaqTabs(): FaqTab[] {
  const { faq } = home;
  return [
    { key: "employers", label: faq.tabs.employers, items: faqItems(hireTalentOverview.faq.items, faq.perTab) },
    {
      key: "seekers",
      label: faq.tabs.seekers,
      items: faqItems(
        jobSeekers.faq.groups.flatMap((group) => group.items),
        faq.perTab,
      ),
    },
  ].filter((tab) => tab.items.length > 0);
}

/**
 * 5. FAQ as reference A's (measured live): 120px centred title, 80px to a 600-wide
 * cream frame with tabs and the accordion, 10px to the contact strip (cream, radius
 * 40, padding 30) with a 13px grey prompt over a 25px line. The email shows only
 * once confirmed (C4); until then the line is the Contact link.
 */
export function HomeFaq() {
  const { faq } = home;
  const tabs = homeFaqTabs();
  const email = revealFact(company.email);

  if (tabs.length === 0) return null;

  return (
    <section aria-labelledby={`${faq.id}-heading`} className="relative z-10 bg-page px-gutter py-section">
      <h2 id={`${faq.id}-heading`} className="text-center text-display text-ink">
        {faq.heading}
      </h2>
      <div className="mx-auto mt-20 flex max-w-150 flex-col gap-2.5">
        <div className="rounded-panel bg-cream p-2.5">
          <FaqTabs tabs={tabs} label={faq.heading} />
        </div>
        <div className="flex items-center gap-5 rounded-panel bg-cream p-7.5 md:gap-12.5">
          <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-full bg-green text-ink">
            <Mail className="size-6" strokeWidth={1.75} />
          </span>
          <div className="min-w-0">
            <p className="text-small text-grey">{faq.contact.prompt}</p>
            {email ? (
              <a href={`mailto:${email.value}`} className="mt-1 inline-block text-emphasis break-all underline-offset-4 hover:underline">
                {email.value}
                {email.unconfirmed ? <UnconfirmedTag className="ml-1" /> : null}
              </a>
            ) : (
              <Link href={faq.contact.link.href} className="mt-1 inline-block text-emphasis underline-offset-4 hover:underline">
                {faq.contact.link.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
