import { cn } from "@/lib/utils";

/**
 * Provisional wordmark (design-system section 8): 20px mark plus the company
 * name in Newsreader 500. A placeholder until the sponsor rules on the logo
 * (decision D2). Purely visual: wrap it in a link with an aria-label.
 */
export function Wordmark({ name, className }: { name: string; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5 text-foreground", className)}>
      <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" focusable="false" className="shrink-0">
        <path d="M0 13h20" stroke="currentColor" strokeWidth="1.5" />
        <path d="M9 13a4 4 0 0 1 8 0z" className="fill-signal" />
      </svg>
      <span className="font-display text-xl leading-none font-medium tracking-[-0.01em]">{name}</span>
    </span>
  );
}
