import { jobNotices } from "@/content/jobSeekers";
import type { Job } from "@/content/types";
import { reviewParts } from "@/lib/content";
import { ArrowLink } from "@/components/ui/arrow-link";
import { RichTextView } from "@/components/sections";
import { FactValue } from "@/components/sections/Unconfirmed";

/**
 * Shared job seeker notices (prd-jobs.md, prd-compliance.md): the short fraud
 * notice and the legal tail of job and apply pages. Copy and gating come from
 * src/content/compliance.ts; nothing here adds wording.
 */

/** "Horizon never asks candidates to pay anything." (C7) or the general fallback, plus the fraud page link. */
export function FraudNotice({ readMore = true, domain = false }: { readMore?: boolean; domain?: boolean }) {
  const { fraud } = jobNotices;
  return (
    <div className="flex flex-col items-start gap-1 text-small text-soft">
      <p>
        <RichTextView text={fraud.sentence} />
        {readMore ? fraud.readMore : null}
        {domain && reviewParts([fraud.domainSentence]).length > 0 ? (
          <>
            {" "}
            <RichTextView text={[fraud.domainSentence]} />
          </>
        ) : null}
      </p>
      <ArrowLink href={fraud.link.href}>{fraud.link.label}</ArrowLink>
    </div>
  );
}

/** The EEO job footer (counsel-gated). Renders nothing until counsel approves it. */
export function EeoJobFooter() {
  return <FactValue fact={jobNotices.eeoJobFooter}>{(text) => <p>{text}</p>}</FactValue>;
}

/** Job detail legal tail: pay note (with pay only), EEO footer, accommodation, fraud. */
export function JobLegalTail({ job }: { job: Job }) {
  const { accommodation, payNote } = jobNotices;
  const hasContact = reviewParts([accommodation.withContact]).length > 0;
  return (
    <div className="flex flex-col gap-4">
      {job.pay ? (
        <FactValue fact={payNote.text}>
          {(text) => (
            <div>
              <p>
                <strong>{payNote.heading}</strong>
              </p>
              <p>{text}</p>
            </div>
          )}
        </FactValue>
      ) : null}
      <EeoJobFooter />
      {hasContact ? (
        <p>
          <RichTextView text={[accommodation.withContact]} />
        </p>
      ) : (
        <div className="flex flex-col items-start gap-1">
          <p>{accommodation.fallback}</p>
          <ArrowLink href={accommodation.fallbackLink.href}>{accommodation.fallbackLink.label}</ArrowLink>
        </div>
      )}
      <FraudNotice readMore={false} />
    </div>
  );
}
