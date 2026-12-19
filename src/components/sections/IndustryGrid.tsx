import Link from "next/link";
import type { Industry } from "@/content/types";
import { shown } from "@/lib/content";
import { Reveal } from "@/components/motion/Reveal";
import { Arrow } from "@/components/ui/arrow";

/**
 * Industries as a ruled ledger (components.md G5): hairlines, no boxes, so it
 * reads differently from ServiceCard objects. Items with a `confirm` note are
 * dropped; with none confirmed it renders nothing.
 */
export function IndustryGrid({ industries }: { industries: readonly Industry[] }) {
  const visible = shown(industries);
  if (visible.length === 0) return null;

  return (
    <Reveal
      as="ul"
      stagger
      className="grid grid-cols-1 border-t-2 border-rule md:grid-cols-2 md:gap-x-8 lg:grid-cols-3"
      itemClassName="border-b border-border"
    >
      {visible.map((industry) => {
        const body = (
          <>
            <h3 className="flex items-start justify-between gap-4 font-display text-title">
              <span className="transition-colors duration-(--dur-instant) group-hover:text-signal-text">{industry.name}</span>
              {industry.href ? (
                <Arrow className="mt-2 shrink-0 motion-safe:group-hover:translate-x-[3px]" />
              ) : null}
            </h3>
            <p className="mt-2 text-small text-soft">{industry.line}</p>
            {industry.roles && industry.roles.length > 0 ? <p className="mt-3 meta">{industry.roles.join(" · ")}</p> : null}
          </>
        );
        return industry.href ? (
          <Link key={industry.slug} href={industry.href} data-motion="transform" className="group block py-6 md:pr-8">
            {body}
          </Link>
        ) : (
          <div key={industry.slug} className="py-6 md:pr-8">
            {body}
          </div>
        );
      })}
    </Reveal>
  );
}
