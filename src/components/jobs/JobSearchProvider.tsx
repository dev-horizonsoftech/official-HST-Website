"use client";

import { createContext, useContext, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

type JobSearchContextValue = {
  /** Replace the URL with a new search; the server re-renders the results. */
  navigate: (href: string) => void;
  pending: boolean;
};

const JobSearchContext = createContext<JobSearchContextValue | null>(null);

/**
 * Progressive enhancement for the job list (components.md E5): filter and sort
 * changes call `router.replace(url, { scroll: false })` inside a transition, so
 * focus stays on the control that changed and the results show a pending
 * state. Without JavaScript the same controls submit as plain GET forms.
 */
export function JobSearchProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();

  function navigate(href: string) {
    startTransition(() => router.replace(href, { scroll: false }));
  }

  return <JobSearchContext value={{ navigate, pending }}>{children}</JobSearchContext>;
}

/** The provider's navigate and pending state; a no-op navigate outside the provider. */
export function useJobSearch(): JobSearchContextValue {
  return useContext(JobSearchContext) ?? { navigate: () => undefined, pending: false };
}

/** Builds the search URL from a filter or sort form's current values (page resets). */
export function formHref(form: HTMLFormElement): string {
  const params = new URLSearchParams();
  for (const [name, value] of new FormData(form)) {
    if (typeof value === "string" && value !== "") params.append(name, value);
  }
  const search = params.toString();
  const action = new URL(form.action, window.location.href).pathname;
  return search ? `${action}?${search}` : action;
}

/**
 * Wraps the results: while a new search is pending the list dims and is
 * `aria-busy`; skeleton rows fade in only after 300 ms, so fast responses
 * never flash a skeleton.
 */
export function JobResultsRegion({ children, className }: { children: ReactNode; className?: string }) {
  const { pending } = useJobSearch();
  return (
    <div aria-busy={pending || undefined} className={cn("relative", className)}>
      <div className={cn("transition-opacity duration-(--dur-instant)", pending && "opacity-60")}>{children}</div>
      {pending ? (
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 flex animate-[hs-fade-in_var(--dur-instant)_linear_300ms_both] flex-col gap-3 bg-day"
        >
          {[0, 1, 2].map((row) => (
            <div key={row} className="h-36 bg-day-hairline" />
          ))}
        </div>
      ) : null}
    </div>
  );
}
