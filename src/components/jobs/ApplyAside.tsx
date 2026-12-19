import { Banknote, Briefcase, MapPin } from "lucide-react";
import { jobBoardUi, jobTerms, type JobBoardUi, type JobTerms } from "@/content/jobs";
import type { Job } from "@/content/types";
import { engagementLabel, payLabel, workLine } from "@/lib/jobs";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "@/components/sections/Eyebrow";
import { CopyLinkButton } from "./CopyLinkButton";

type ApplyAsideProps = {
  job: Job;
  /** Where "Apply now" goes: "#apply" (inline form) or `/jobs/{key}/apply`. */
  applyHref: string;
  /** At most 120 characters, a confirmed promise only (who reviews and when). */
  reassurance?: string;
  copy?: JobBoardUi["detail"]["aside"];
  terms?: JobTerms;
  className?: string;
};

/**
 * The apply action, always in reach on the job page (components.md E6): a
 * sticky card from lg. Below lg the page's StickyAsk bar carries the action.
 */
export function ApplyAside({
  job,
  applyHref,
  reassurance,
  copy = jobBoardUi.detail.aside,
  terms = jobTerms,
  className,
}: ApplyAsideProps) {
  const pay = payLabel(job, terms);
  const rows = [
    { icon: MapPin, text: workLine(job, terms) },
    { icon: Briefcase, text: engagementLabel(job, terms) },
    ...(pay ? [{ icon: Banknote, text: pay }] : []),
  ];

  return (
    <aside
      aria-label={copy.label}
      className={cn(
        "rounded-lg border border-transparent bg-card p-6 lg:sticky lg:top-[calc(var(--spacing-header-offset)+1rem)] lg:self-start",
        className,
      )}
    >
      <Eyebrow>{copy.eyebrow}</Eyebrow>
      <p className="mt-3 text-h4 font-semibold">{job.title}</p>
      <ul className="mt-4 flex flex-col gap-2">
        {rows.map((row) => (
          <li key={row.text} className="flex items-start gap-2 meta">
            <row.icon aria-hidden="true" focusable="false" size={16} strokeWidth={1.5} className="mt-0.5 shrink-0" />
            {row.text}
          </li>
        ))}
      </ul>
      <ButtonLink href={applyHref} variant="accent" className="mt-6 w-full">
        {copy.apply}
      </ButtonLink>
      <CopyLinkButton label={copy.copyLink} copiedLabel={copy.copied} className="mt-2 w-full" />
      {reassurance ? <p className="mt-4 text-small text-soft">{reassurance}</p> : null}
    </aside>
  );
}
