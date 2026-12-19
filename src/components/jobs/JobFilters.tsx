"use client";

import { useRef, useState, type ChangeEvent, type ReactNode } from "react";
import { Check, ChevronDown, SlidersHorizontal, X } from "lucide-react";
import type { JobBoardUi, JobTerms } from "@/content/jobs";
import {
  clearedQuery,
  filterCount,
  jobSearchHref,
  REMOTE_STATE,
  showFacet,
  type FacetOption,
  type JobFacets,
  type JobQuery,
} from "@/lib/jobs";
import { duration, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { formHref, useJobSearch } from "./JobSearchProvider";

type JobFiltersProps = {
  /** "aside": the lg column. "sheet": the "Filters (n)" button and bottom sheet below lg. */
  mode: "aside" | "sheet";
  /** GET target of the form. */
  action: string;
  query: JobQuery;
  facets: JobFacets;
  skillNames: Readonly<Record<string, string>>;
  /** Roles the current filters show (sheet footer "Show 24 roles"). */
  resultCount: number;
  terms: JobTerms;
  copy: JobBoardUi["filters"];
};

/** How many skill options show before "Show all". */
const SKILL_PREVIEW = 6;

type Selection = { skill: string[]; type: string[]; work: string[]; state: string };

function selectionOf(query: JobQuery): Selection {
  return { skill: query.skill, type: query.type, work: query.work, state: query.state ?? "" };
}

/**
 * Job filters (components.md E5, prd-jobs.md section 3): a plain GET form with
 * fieldset/legend groups and native inputs, so it works without JavaScript
 * (the "Apply filters" button is visible only then). With JavaScript every
 * change replaces the URL in a transition; the server re-renders results and
 * focus stays on the control. A group renders only with at least 2 options.
 *
 * Below lg the same form lives in a native modal <dialog> sheet (focus is
 * trapped, Esc closes, focus returns to the trigger). Without JavaScript the
 * sheet's form is shown inline instead.
 */
export function JobFilters({ mode, action, query, facets, skillNames, resultCount, terms, copy }: JobFiltersProps) {
  const { navigate } = useJobSearch();
  const queryKey = jobSearchHref(query);
  const [selection, setSelection] = useState<Selection>(() => selectionOf(query));
  const [syncedKey, setSyncedKey] = useState(queryKey);
  const [expanded, setExpanded] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // A chip, "Clear all" or back navigation changed the query: follow it.
  if (queryKey !== syncedKey) {
    setSyncedKey(queryKey);
    setSelection(selectionOf(query));
  }

  const prefix = `job-filters-${mode}`;
  const count = filterCount(query);
  const clearHref = jobSearchHref(clearedQuery(query), action);

  function onChange(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.currentTarget;
    const form = event.currentTarget.form;
    if (name === "state") {
      setSelection((current) => ({ ...current, state: value }));
    } else if (name === "skill" || name === "type" || name === "work") {
      const checked = (event.currentTarget as HTMLInputElement).checked;
      setSelection((current) => ({
        ...current,
        [name]: checked ? [...current[name], value] : current[name].filter((item) => item !== value),
      }));
    }
    if (form) navigate(formHref(form));
  }

  function checkboxGroup(name: "skill" | "type" | "work", legend: string, options: FacetOption[], label: (value: string) => string) {
    if (!showFacet(options)) return null;
    const collapsible = name === "skill" && options.length > SKILL_PREVIEW;
    return (
      <fieldset className="border-t border-day-line py-5">
        <legend className="float-left mb-3 w-full label">{legend}</legend>
        <div className="clear-left flex flex-col">
          {options.map((option, index) => {
            const id = `${prefix}-${name}-${option.value}`;
            const checked = selection[name].includes(option.value);
            const hiddenUntilExpanded = collapsible && !expanded && index >= SKILL_PREVIEW && !checked;
            return (
              <label
                key={option.value}
                htmlFor={id}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center gap-3 text-small",
                  hiddenUntilExpanded && "hidden noscript:flex",
                )}
              >
                <span className="relative inline-flex size-5 shrink-0">
                  <input
                    id={id}
                    type="checkbox"
                    name={name}
                    value={option.value}
                    checked={checked}
                    onChange={onChange}
                    className="peer size-5 cursor-pointer appearance-none border border-day-line bg-day transition-colors duration-(--dur-instant) checked:border-on-day checked:bg-on-day hover:border-on-day"
                  />
                  <Check
                    aria-hidden="true"
                    focusable="false"
                    size={12}
                    strokeWidth={2.5}
                    className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-day opacity-0 peer-checked:opacity-100"
                  />
                </span>
                <span className="flex-1">{label(option.value)}</span>
                <span className="meta">{option.count}</span>
              </label>
            );
          })}
          {collapsible ? (
            <button
              type="button"
              aria-expanded={expanded}
              onClick={() => setExpanded((value) => !value)}
              className="mt-1 inline-flex min-h-11 items-center gap-2 self-start text-small font-medium underline decoration-on-day underline-offset-[0.22em] noscript:hidden"
            >
              {expanded ? copy.showFewer : copy.showAll}
            </button>
          ) : null}
        </div>
      </fieldset>
    );
  }

  const stateLabel = (value: string) => (value === REMOTE_STATE ? terms.remoteStateOption : value);
  const stateId = `${prefix}-state`;

  const form = (footer?: ReactNode) => (
    <form
      action={action}
      method="get"
      aria-label={copy.label}
      className={cn(mode === "sheet" && "flex min-h-0 flex-1 flex-col")}
    >
      {query.q ? <input type="hidden" name="q" value={query.q} /> : null}
      {query.sort !== "newest" ? <input type="hidden" name="sort" value={query.sort} /> : null}
      <div className={cn(mode === "sheet" && "min-h-0 flex-1 overflow-y-auto px-5")}>
        {checkboxGroup("skill", copy.skill, facets.skill, (value) => skillNames[value] ?? value)}
        {checkboxGroup("type", copy.type, facets.type, (value) => terms.engagement[value as keyof JobTerms["engagement"]] ?? value)}
        {checkboxGroup("work", copy.work, facets.work, (value) => terms.remotePolicy[value as keyof JobTerms["remotePolicy"]] ?? value)}
        {showFacet(facets.state) ? (
          <div className="border-t border-day-line py-5">
            <label htmlFor={stateId} className="mb-3 block label">
              {copy.state}
            </label>
            <span className="relative block">
              <select
                id={stateId}
                name="state"
                value={selection.state}
                onChange={onChange}
                className="block h-13 w-full appearance-none border border-day-line bg-day pr-10 pl-4 text-body text-on-day hover:border-on-day focus-visible:border-on-day"
              >
                <option value="">{copy.anyOption}</option>
                {facets.state.map((option) => (
                  <option key={option.value} value={option.value}>
                    {stateLabel(option.value)} ({option.count})
                  </option>
                ))}
              </select>
              <ChevronDown
                aria-hidden="true"
                focusable="false"
                size={16}
                strokeWidth={1.5}
                className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2 text-on-day/90"
              />
            </span>
          </div>
        ) : null}
        <div className="border-t border-day-line pt-5 sr-only noscript:not-sr-only">
          <Button type="submit" variant="primary">
            {copy.apply}
          </Button>
        </div>
      </div>
      {footer}
    </form>
  );

  if (mode === "aside") return form();

  const showLabel = resultCount === 1 ? copy.showResults.one : copy.showResults.many.replace("{count}", String(resultCount));

  /** Slide up 280ms (opacity only under reduced motion); Web Animations, transform and opacity only. */
  function openSheet() {
    dialogRef.current?.showModal();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    panelRef.current?.animate(
      reduce
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [
            { opacity: 0, transform: "translateY(100%)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
      reduce
        ? { duration: duration.instant * 1000 }
        : { duration: duration.panel * 1000, easing: `cubic-bezier(${ease.inOut.join(",")})` },
    );
  }

  function closeSheet() {
    dialogRef.current?.close();
  }

  return (
    <>
      <Button ref={triggerRef} type="button" variant="secondary" size="sm" onClick={openSheet} aria-haspopup="dialog" className="noscript:hidden">
        <span className="inline-flex items-center gap-2">
          <SlidersHorizontal aria-hidden="true" focusable="false" size={16} strokeWidth={1.5} />
          {count > 0 ? `${copy.open} (${count})` : copy.open}
        </span>
      </Button>
      <dialog
        ref={dialogRef}
        onClose={() => triggerRef.current?.focus()}
        aria-labelledby={`${prefix}-title`}
        onClick={(event) => {
          if (event.target === event.currentTarget) closeSheet();
        }}
        className={cn(
          "fixed inset-x-0 top-auto bottom-0 m-0 max-h-[85svh] w-full max-w-none bg-transparent p-0 backdrop:bg-ink/40",
          "noscript:relative noscript:mt-4 noscript:block noscript:max-h-none",
        )}
      >
          <div
            ref={panelRef}
            className="flex max-h-[85svh] flex-col bg-day text-on-day noscript:max-h-none noscript: noscript:border noscript:border-day-line"
          >
            <div className="flex items-center justify-between px-5 pt-4 pb-2">
              <h2 id={`${prefix}-title`} className="text-h4 font-sans font-semibold">
                {copy.label}
              </h2>
              <button
                type="button"
                onClick={closeSheet}
                aria-label={copy.close}
                className="inline-flex size-11 items-center justify-center hover:bg-day-hairline-hairline noscript:hidden"
              >
                <X aria-hidden="true" focusable="false" size={20} strokeWidth={1.5} />
              </button>
            </div>
            {form(
              <div className="flex items-center gap-3 border-t border-day-line bg-day px-5 py-4 noscript:hidden">
                <Button type="button" variant="primary" onClick={closeSheet} className="flex-1">
                  {showLabel}
                </Button>
                <a
                  href={clearHref}
                  onClick={(event) => {
                    event.preventDefault();
                    navigate(clearHref);
                  }}
                  className="inline-flex h-12 items-center px-5 text-ui hover:bg-day-hairline-hairline"
                >
                  {copy.clearAll}
                </a>
              </div>,
            )}
          </div>
      </dialog>
    </>
  );
}
