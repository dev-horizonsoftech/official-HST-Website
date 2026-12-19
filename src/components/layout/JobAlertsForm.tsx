"use client";

import { useActionState, useId } from "react";
import { subscribeJobAlerts, type JobAlertsField } from "@/app/actions/job-alerts";
import { initialFormState } from "@/lib/forms/state";
import { Button } from "@/components/ui/button";

type JobAlertsFormProps = {
  copy: { label: string; placeholder: string; submit: string; notConfigured: string; error: string };
};

/**
 * The footer's email field (reference newsletter block): white field with the green
 * pill inside it. Works without JS (server action). Honest outcome: a valid address
 * shows the "not switched on" message; nothing is saved.
 */
export function JobAlertsForm({ copy }: JobAlertsFormProps) {
  const [state, action, pending] = useActionState(subscribeJobAlerts, initialFormState<JobAlertsField>());
  const id = useId();
  const error = state.errors.email;

  return (
    <form action={action} noValidate className="flex max-w-97.5 flex-col gap-3">
      <label htmlFor={`${id}-email`} className="sr-only">
        {copy.label}
      </label>
      <div className="flex h-10.75 items-center rounded-full bg-white pl-4">
        <input
          id={`${id}-email`}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          defaultValue={state.values.email ?? ""}
          placeholder={copy.placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          className="min-w-0 flex-1 bg-transparent text-ui text-ink placeholder:text-grey focus-visible:outline-offset-4"
        />
        <Button type="submit" variant="accent" loading={pending} aria-disabled={pending || undefined}>
          {copy.submit}
        </Button>
      </div>
      <p role="status" aria-live="polite" className="min-h-5 text-small text-ink">
        {error ? (
          <span id={`${id}-error`}>{error}</span>
        ) : state.status === "not_configured" ? (
          copy.notConfigured
        ) : state.status === "error" ? (
          copy.error
        ) : null}
      </p>
    </form>
  );
}
