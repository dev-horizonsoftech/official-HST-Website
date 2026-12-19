import Link from "next/link";
import type { Link as LinkType } from "@/content/types";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowCircle } from "@/components/ui/arrow-circle";
import { ArrowLink } from "@/components/ui/arrow-link";
import { ButtonLink } from "@/components/ui/button";
import { Eyebrow } from "./Eyebrow";

export type AudienceDoor = {
  /** Stable id: "employers" or "consultants". */
  id: string;
  /** At most 24 characters, e.g. "For employers". */
  eyebrow: string;
  /** full: the door's promise, at most 48. compact: the label, at most 32. */
  title: string;
  /** full only: 3 points, each at most 80 characters. */
  points?: readonly string[];
  /** The door's main action (label at most 22). In compact, the whole card links here. */
  primary: LinkType;
  /** full only: arrow link, at most 28. */
  secondary?: LinkType;
};

type AudienceDoorsProps = {
  /** [employers, consultants]: the first is the ink door, the second the ember door. */
  doors: readonly [AudienceDoor, AudienceDoor];
  variant?: "full" | "compact";
  /**
   * The page's one ember surface is still free (default true). Pass false when
   * the page already renders an ember CtaBand: the consultant door turns stone.
   */
  emberAvailable?: boolean;
  /** Accessible name of the group (full: the section). */
  label: string;
  className?: string;
};

/** The dual front door: "I'm hiring" / "I'm looking for work" (components.md E1). */
export function AudienceDoors({ doors, variant = "full", emberAvailable = true, label, className }: AudienceDoorsProps) {
  if (variant === "compact") {
    return (
      <Reveal as="ul" stagger className={cn("grid grid-cols-1 gap-3 md:grid-cols-2", className)}>
        {doors.map((door) => {
          const eyebrowId = `door-${door.id}-eyebrow`;
          return (
            <Link
              key={door.id}
              href={door.primary.href}
              aria-describedby={eyebrowId}
              className="group flex min-h-24 items-center justify-between gap-6 rounded-lg border border-transparent bg-card p-6 transition-colors duration-(--dur-instant) hover:border-foreground"
            >
              <span>
                <span id={eyebrowId} className="block eyebrow">
                  {door.eyebrow}
                </span>
                <span className="mt-2 block font-display text-title">{door.title}</span>
              </span>
              <ArrowCircle />
            </Link>
          );
        })}
      </Reveal>
    );
  }

  const surfaces = ["surface-ink", emberAvailable ? "surface-ember" : "surface-stone"] as const;
  return (
    <section aria-label={label} className={cn("pb-section", className)}>
      <Reveal as="ul" stagger className="mx-frame grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3">
        {doors.map((door, index) => {
          const titleId = `door-${door.id}-title`;
          return (
            <article
              key={door.id}
              aria-labelledby={titleId}
              className={cn(
                "flex h-full flex-col rounded-panel p-6 md:min-h-104 md:p-10 lg:min-h-128 lg:p-12",
                surfaces[index],
              )}
            >
              <Eyebrow>{door.eyebrow}</Eyebrow>
              <h2 id={titleId} className="mt-4 max-w-[16ch] text-h2">
                {door.title}
              </h2>
              {door.points && door.points.length > 0 ? (
                <ul className="mt-8 border-t-2 border-rule">
                  {door.points.map((point) => (
                    <li key={point} className="border-b border-border py-3 text-body">
                      {point}
                    </li>
                  ))}
                </ul>
              ) : null}
              <div className="mt-auto flex flex-col gap-4 pt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <ButtonLink
                  href={door.primary.href}
                  variant={index === 0 ? "accent" : "primary"}
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  {door.primary.label}
                </ButtonLink>
                {door.secondary ? <ArrowLink href={door.secondary.href}>{door.secondary.label}</ArrowLink> : null}
              </div>
            </article>
          );
        })}
      </Reveal>
    </section>
  );
}
