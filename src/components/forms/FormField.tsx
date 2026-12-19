import type { ReactNode } from "react";
import { CircleAlert, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type FormFieldProps = {
  /** id of the control inside; also the base for the help and error ids. */
  id: string;
  label: string;
  /** Renders `optionalLabel` after the label. */
  optional?: boolean;
  optionalLabel?: string;
  help?: string;
  error?: string;
  className?: string;
  /** The control. Give it `id`, `aria-invalid` and `aria-describedby={describedBy(...)}`. */
  children: ReactNode;
};

/*
 * v3 fields (docs/design/v3/pages.md section 1.5): square, 48 high, a 1px underline, the label in
 * Geist Mono 13 at weight 300 above the field, the error in mono 13 below it. Colours come from
 * the surface variables `FormCard` sets per tone (`--field-ink`, `--field-soft`, `--field-line`,
 * `--field-error`); day is the default. Focus: the global ring plus a 2px `--field-ink` underline.
 */

/** Mono label above a field or group: 13/16.9, uppercase, tracking 0.26px (weight 300 from the global rule). */
const labelClass = "mb-2 block font-label text-[0.8125rem]/[1.3] tracking-[0.26px] text-(--field-ink) uppercase";
/** Mono help and error lines under a field. */
const noteClass = "mt-2 font-label text-[0.8125rem]/[1.4]";

/** Error line: the message in `--field-error`, after a small alert mark in the error colour. */
function FieldError({ id, error }: { id: string; error: string }) {
  return (
    <p id={`${id}-error`} className={cn(noteClass, "flex items-start gap-2 text-(--field-error)")}>
      <CircleAlert aria-hidden="true" focusable="false" size={14} strokeWidth={1.5} className="mt-0.5 shrink-0 text-error" />
      <span>{error}</span>
    </p>
  );
}

/**
 * Label, control, help and error for one field. Error text has no live role: the form's
 * single status region and error summary announce errors.
 */
export function FormField({ id, label, optional, optionalLabel, help, error, className, children }: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className={labelClass}>
        {label}
        {optional && optionalLabel ? <span className="text-(--field-soft)"> {optionalLabel}</span> : null}
      </label>
      {children}
      {help ? (
        <p id={`${id}-help`} className={cn(noteClass, "text-(--field-soft)")}>
          {help}
        </p>
      ) : null}
      {error ? <FieldError id={id} error={error} /> : null}
    </div>
  );
}

/** `aria-describedby` for a control rendered inside FormField. */
export function describedBy(id: string, parts: { help?: string; error?: string }): string | undefined {
  const ids = [parts.help ? `${id}-help` : null, parts.error ? `${id}-error` : null].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

/**
 * Input: square, 48 high, transparent, a 1px `--field-line` underline. Hover and focus draw the
 * underline in `--field-ink` (2px on focus, as an inset shadow so the text never moves); invalid
 * draws it in the error colour.
 */
export const controlClass = cn(
  "block h-12 w-full rounded-none border-0 border-b border-(--field-line) bg-transparent px-0 text-base/[1.5] font-light text-(--field-ink)",
  "placeholder:text-(--field-soft) hover:border-(--field-ink)",
  "focus-visible:border-(--field-ink) focus-visible:shadow-[inset_0_-1px_0_var(--field-ink),0_0_0_4px_var(--ring-halo)]",
  "aria-invalid:border-error",
  "transition-colors duration-(--dur-instant) ease-snap",
);

export const textareaClass = cn(controlClass, "h-auto min-h-40 py-3 leading-[1.7]");

/** Native select: input styling, room for the chevron. Always give it an empty first option (never preselect). */
export const selectClass = cn(controlClass, "appearance-none pr-8 [&>option]:bg-day [&>option]:text-on-day");

/** File input: native control, its button a square outlined block ("Choose file"); the filename reads as meta. */
export const fileClass = cn(
  "block w-full font-label text-[0.8125rem]/[1.4] text-(--field-soft)",
  "file:mr-4 file:h-10 file:cursor-pointer file:rounded-none file:border file:border-(--field-ink) file:bg-transparent file:px-4",
  "file:font-sans file:text-[0.875rem] file:text-(--field-ink) hover:file:bg-(--field-ink) hover:file:text-(--field-surface)",
  "aria-invalid:file:border-error",
);

/** Checkbox and radio: 20px boxes in 44px rows, square, in the surface's ink. */
export const choiceRowClass = "flex min-h-11 cursor-pointer items-center gap-3 text-base/[1.5] font-light text-(--field-ink)";
export const checkboxClass = "size-5 shrink-0 cursor-pointer rounded-none accent-(--field-ink)";
export const radioClass = "size-5 shrink-0 cursor-pointer accent-(--field-ink)";

/** Native select with the input styling and a chevron. */
export function SelectChevron() {
  return (
    <ChevronDown
      aria-hidden="true"
      focusable="false"
      size={16}
      strokeWidth={1.5}
      className="pointer-events-none absolute top-1/2 right-0 -translate-y-1/2 text-(--field-ink)"
    />
  );
}

type ChoiceGroupProps = {
  /** id of the fieldset; the first control gets `${id}-${first value}`; error and help ids follow FormField. */
  id: string;
  legend: string;
  optional?: boolean;
  optionalLabel?: string;
  help?: string;
  error?: string;
  className?: string;
  /** The checkbox or radio rows. */
  children: ReactNode;
};

/**
 * A group of checkboxes or radios (components.md H1): fieldset and legend,
 * 44px rows. Give each input `aria-describedby={describedBy(id, ...)}`.
 */
export function ChoiceGroup({ id, legend, optional, optionalLabel, help, error, className, children }: ChoiceGroupProps) {
  return (
    <fieldset id={id} className={className} aria-describedby={describedBy(id, { help, error })}>
      <legend className={cn(labelClass, "mb-1")}>
        {legend}
        {optional && optionalLabel ? <span className="text-(--field-soft)"> {optionalLabel}</span> : null}
      </legend>
      {help ? (
        <p id={`${id}-help`} className={cn(noteClass, "mt-0 mb-2 text-(--field-soft)")}>
          {help}
        </p>
      ) : null}
      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:gap-x-6">{children}</div>
      {error ? <FieldError id={id} error={error} /> : null}
    </fieldset>
  );
}

/** Surface variables for the v3 fields, per tone; a parent may set `--form-*` to switch to night. */
export const formSurface = cn(
  "[--field-ink:var(--form-ink,var(--color-on-day))] [--field-soft:var(--form-soft,var(--color-on-day-2))]",
  "[--field-line:var(--form-line,var(--color-day-line))] [--field-surface:var(--form-surface,var(--color-day))]",
  "[--field-error:var(--form-error,var(--color-error))]",
);

/** `--form-*` values for a form on a night surface (set them on any ancestor of the form). */
export const nightFormVars = cn(
  "[--form-ink:var(--color-on-night)] [--form-soft:var(--color-on-night-2)] [--form-line:var(--color-night-line)]",
  "[--form-surface:var(--color-night)] [--form-error:var(--color-on-night)]",
);
