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

/**
 * Label, control, help and error for one field (design-system section 8,
 * Input). Error text has no live role: the form's single status region and
 * error summary announce errors.
 */
export function FormField({ id, label, optional, optionalLabel, help, error, className, children }: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-2 block text-small font-medium text-foreground">
        {label}
        {optional && optionalLabel ? <span className="font-normal text-muted-foreground"> {optionalLabel}</span> : null}
      </label>
      {children}
      {help ? (
        <p id={`${id}-help`} className="mt-2 text-small text-soft">
          {help}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-2 text-small text-destructive">
          <CircleAlert aria-hidden="true" focusable="false" size={16} strokeWidth={1.5} className="mt-0.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

/** `aria-describedby` for a control rendered inside FormField. */
export function describedBy(id: string, parts: { help?: string; error?: string }): string | undefined {
  const ids = [parts.help ? `${id}-help` : null, parts.error ? `${id}-error` : null].filter(Boolean);
  return ids.length > 0 ? ids.join(" ") : undefined;
}

/** Input styling: 48px, white, line-strong border, destructive when aria-invalid. */
export const controlClass = cn(
  "block h-12 w-full rounded-md border border-input bg-card px-3.5 text-body text-foreground",
  "placeholder:text-muted-foreground hover:border-soft focus-visible:border-foreground",
  "aria-invalid:border-destructive read-only:bg-muted",
  "transition-colors duration-(--dur-instant) ease-out",
);

export const textareaClass = cn(controlClass, "h-auto min-h-40 py-3 leading-normal");

/** File input: native control, its button styled as a secondary button. */
export const fileClass = cn(
  "block w-full text-small text-soft",
  "file:mr-4 file:h-12 file:cursor-pointer file:rounded-md file:border file:border-input file:bg-transparent file:px-5",
  "file:text-[0.9375rem] file:font-medium file:text-foreground hover:file:border-foreground hover:file:bg-card",
  "aria-invalid:file:border-destructive",
);

/** Native select with the input styling and a chevron. */
export function SelectChevron() {
  return (
    <ChevronDown
      aria-hidden="true"
      focusable="false"
      size={16}
      strokeWidth={1.5}
      className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-soft"
    />
  );
}
