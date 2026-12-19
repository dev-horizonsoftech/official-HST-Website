"use client";

import { ChevronDown } from "lucide-react";
import type { JobBoardUi, JobTerms } from "@/content/jobs";
import { jobSorts, type JobSort } from "@/lib/jobs";
import { formHref, useJobSearch } from "./JobSearchProvider";

type JobSortSelectProps = {
  action: string;
  sort: JobSort;
  /** The current search without sort and page, as hidden fields. */
  hidden: readonly (readonly [string, string])[];
  idPrefix: string;
  label: JobBoardUi["results"]["sortLabel"];
  /** Submit label shown only without JavaScript. */
  submitLabel: string;
  options: JobTerms["sort"];
};

/** Sort control: a GET form; with JavaScript it applies on change. */
export function JobSortSelect({ action, sort, hidden, idPrefix, label, submitLabel, options }: JobSortSelectProps) {
  const { navigate } = useJobSearch();
  const id = `${idPrefix}-sort`;
  return (
    <form action={action} method="get" className="flex items-center gap-2">
      {hidden.map(([name, value]) => (
        <input key={`${name}-${value}`} type="hidden" name={name} value={value} />
      ))}
      <label htmlFor={id} className="label text-on-day/90">
        {label}
      </label>
      <span className="relative">
        <select
          id={id}
          name="sort"
          defaultValue={sort}
          onChange={(event) => navigate(formHref(event.currentTarget.form as HTMLFormElement))}
          className="h-10 appearance-none border border-day-line bg-day pr-9 pl-4 text-small font-medium text-on-day hover:border-on-day"
        >
          {jobSorts.map((value) => (
            <option key={value} value={value}>
              {options[value]}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          focusable="false"
          size={16}
          strokeWidth={1.5}
          className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-on-day/90"
        />
      </span>
      <button type="submit" className="hidden h-10 border border-day-line px-4 text-small font-medium noscript:inline-flex noscript:items-center">
        {submitLabel}
      </button>
    </form>
  );
}
