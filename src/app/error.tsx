"use client";

import { errorPage } from "@/content/system";
import { Container } from "@/components/layout/Container";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/sections/Eyebrow";

/**
 * Route error boundary. Shows a calm message and a retry; the error itself is
 * not shown (server errors arrive redacted with a digest in production).
 */
export default function RouteError({ retry }: { error: unknown; retry: () => void }) {
  return (
    <section aria-labelledby="error-title" className="min-h-[70dvh] py-section">
      <Container>
        <div className="max-w-measure">
          <Eyebrow>{errorPage.eyebrow}</Eyebrow>
          <h1 id="error-title" className="mt-6 text-h1">
            {errorPage.title}
          </h1>
          <p className="mt-5 text-lead text-soft">{errorPage.lead}</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
            <Button onClick={() => retry()} className="w-full sm:w-auto">
              {errorPage.retryLabel}
            </Button>
            <ArrowLink href={errorPage.homeLink.href}>{errorPage.homeLink.label}</ArrowLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
