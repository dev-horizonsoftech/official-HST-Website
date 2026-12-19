"use client";

import { jobBoardUi } from "@/content/jobs";
import { Container } from "@/components/layout/Container";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Button } from "@/components/ui/button";

/**
 * Find Jobs error boundary (prd-jobs.md "Error"): only reachable once a feed
 * replaces the jobs file. A retry plus the resume route; the error itself is
 * not shown.
 */
export default function JobsError({ retry }: { error: unknown; retry: () => void }) {
  const { error } = jobBoardUi.empty;
  return (
    <section aria-labelledby="jobs-error-title" className="min-h-[60dvh] py-section">
      <Container>
        <div role="alert" className="max-w-measure">
          <h1 id="jobs-error-title" className="text-h1">
            {error.title}
          </h1>
          <p className="mt-5 text-lead text-soft">{error.body}</p>
        </div>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
          <Button onClick={() => retry()} className="w-full sm:w-auto">
            {error.retry}
          </Button>
          <ArrowLink href={error.resume.href}>{error.resume.label}</ArrowLink>
        </div>
      </Container>
    </section>
  );
}
