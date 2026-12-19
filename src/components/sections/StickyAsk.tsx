import type { Link } from "@/content/types";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "./Eyebrow";
import { StickyAskBar } from "./StickyAskBar";

type StickyAskAsideProps = {
  variant: "aside";
  /** At most 24 characters. */
  eyebrow?: string;
  /** At most 60 characters. */
  prompt: string;
  /** 1 to 3 focus terms, each at most 24 characters. */
  terms?: readonly string[];
  /** Label at most 22 characters. */
  action: Link;
  /** At most 120 characters; confirmed promises only. */
  reassurance?: string;
  className?: string;
};

type StickyAskBarProps = {
  variant: "bar";
  /** At most 32 characters; never truncated, so shorten the copy instead. */
  prompt: string;
  /** Label at most 16 characters. */
  action: Link;
};

export type StickyAskProps = StickyAskAsideProps | StickyAskBarProps;

/**
 * Keeps the page's ask in view on long pages (components.md E7).
 * - `aside` (server, lg and up): a sticky card for pages with a right rail.
 * - `bar` (client, below lg): a floating pill that appears once the page's
 *   `[data-ask-sentinel]` scrolls away and hides while a `[data-ask-hide]` block
 *   (CtaBand), `#apply` or the footer is in view. Not rendered without JS.
 */
export function StickyAsk(props: StickyAskProps) {
  if (props.variant === "bar") return <StickyAskBar prompt={props.prompt} action={props.action} />;

  const { eyebrow, prompt, terms, action, reassurance, className } = props;
  return (
    <aside
      aria-label={prompt}
      className={cn(
        "sticky top-[calc(var(--spacing-header-offset)+1rem)] hidden self-start rounded-lg border border-border bg-card p-6 lg:block",
        className,
      )}
    >
      {eyebrow ? <Eyebrow>{eyebrow}</Eyebrow> : null}
      <p className={cn("text-h4 font-semibold", eyebrow && "mt-3")}>{prompt}</p>
      {terms && terms.length > 0 ? (
        <ul className="mt-4 flex flex-col gap-1">
          {terms.map((term) => (
            <li key={term} className="meta">
              {term}
            </li>
          ))}
        </ul>
      ) : null}
      <ButtonLink href={action.href} variant="accent" className="mt-6 w-full">
        {action.label}
      </ButtonLink>
      {reassurance ? <p className="mt-4 text-small text-soft">{reassurance}</p> : null}
    </aside>
  );
}
