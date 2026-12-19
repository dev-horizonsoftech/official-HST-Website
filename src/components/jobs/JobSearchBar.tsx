import { Search } from "lucide-react";
import { jobBoardUi, type JobBoardUi } from "@/content/jobs";
import { QUERY_MAX } from "@/lib/jobs";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type JobSearchBarProps = {
  /** GET target (default "/jobs"). */
  action?: string;
  /** "full" (keywords + location) or "compact" (keywords only, inside a hero on ink). */
  variant?: "full" | "compact";
  /** Values from the URL, so the bar keeps the current search. */
  defaults?: { q?: string; state?: string };
  /**
   * Location options (states with open roles). The location select renders
   * only when there are at least 2; free-text locations do not map to the
   * job filters (prd-jobs.md `state`).
   */
  stateOptions?: readonly { value: string; label: string }[];
  /** Other current filters to carry through a new keyword search. */
  hidden?: Readonly<Record<string, readonly string[]>>;
  /** Prefix for control ids when two bars share a page. */
  idPrefix?: string;
  copy?: JobBoardUi["search"];
  className?: string;
};

const fieldLabel = "block label text-on-day/90";
const fieldInput =
  "mt-1 block w-full bg-transparent text-body text-on-day placeholder:text-on-day/90 focus-visible:outline-offset-4";

/**
 * The consultant's front door (components.md E2): a plain GET form to the jobs
 * route, so it works without JavaScript. A white object on any surface: a pill
 * from md, a stacked card at 375. Visible labels; placeholders are examples only.
 */
export function JobSearchBar({
  action = "/jobs",
  variant = "full",
  defaults = {},
  stateOptions = [],
  hidden = {},
  idPrefix = "job-search",
  copy = jobBoardUi.search,
  className,
}: JobSearchBarProps) {
  const showLocation = variant === "full" && stateOptions.length >= 2;
  const qId = `${idPrefix}-q`;
  const stateId = `${idPrefix}-state`;

  return (
    <form
      role="search"
      action={action}
      method="get"
      aria-label={copy.label}
      className={cn(
        "flex flex-col gap-1 border border-day-line bg-day p-2 text-on-day",
        "transition-colors duration-(--dur-instant) focus-within:border-on-day",
        "md:flex-row md:items-center md:gap-0 md: md:pr-2 md:pl-2",
        variant === "compact" ? "md:h-14 md:pl-1" : "md:h-16",
        className,
      )}
    >
      {Object.entries(hidden).flatMap(([name, values]) =>
        values.map((value) => <input key={`${name}-${value}`} type="hidden" name={name} value={value} />),
      )}
      <div className="flex min-h-14 flex-1 flex-col justify-center px-4 md:px-5">
        <label htmlFor={qId} className={fieldLabel}>
          {copy.keywords.label}
        </label>
        <input
          id={qId}
          name="q"
          type="search"
          defaultValue={defaults.q ?? ""}
          maxLength={QUERY_MAX}
          placeholder={copy.keywords.placeholder}
          autoComplete="off"
          enterKeyHint="search"
          className={fieldInput}
        />
      </div>
      {showLocation ? (
        <>
          <span aria-hidden="true" className="mx-4 h-px bg-border md:mx-0 md:h-8 md:w-px" />
          <div className="flex min-h-14 flex-col justify-center px-4 md:w-64 md:px-5">
            <label htmlFor={stateId} className={fieldLabel}>
              {copy.location.label}
            </label>
            <select id={stateId} name="state" defaultValue={defaults.state ?? ""} className={cn(fieldInput, "appearance-none")}>
              <option value="">{copy.location.anyOption}</option>
              {stateOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </>
      ) : null}
      <Button type="submit" variant="accent" className="mt-1 w-full md:mt-0 md:w-auto">
        <span className="inline-flex items-center gap-2">
          <Search aria-hidden="true" focusable="false" size={16} strokeWidth={1.75} />
          {variant === "compact" ? copy.submitCompact : copy.submit}
        </span>
      </Button>
    </form>
  );
}
