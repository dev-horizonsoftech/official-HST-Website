import { useSyncExternalStore } from "react";

function subscribe(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

/**
 * A query parameter read on the client after hydration (undefined on the server and during
 * hydration, so the markup matches). Used for form prefills (`?topic=`, `?type=`) instead of
 * reading searchParams under Suspense, which streamed a second copy of the form into the page
 * and left duplicate ids for about 100 ms after load (HS-089). Without JavaScript there is no
 * prefill, as before. A soft navigation re-renders the form, which reads the new value.
 */
export function useQueryParam(name: string): string | undefined {
  return useSyncExternalStore(
    subscribe,
    () => new URLSearchParams(window.location.search).get(name) ?? undefined,
    () => undefined,
  );
}
