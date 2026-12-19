import Link from "next/link";
import type { Service } from "@/content/types";
import { indexLabel } from "@/lib/content";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/motion/Reveal";
import { ArrowCircle } from "@/components/ui/arrow-circle";

type ServiceGridProps = {
  services: readonly Service[];
  /** "cards" (object grid, h3 titles) or "list" (full-width rows with h2 titles, for an index). */
  variant: "cards" | "list";
  /** v1 prop, no longer rendered (components.md G1 removes the "Explore" label). */
  linkLabel?: string;
  /** Route prefix of each card's link (default "/services"). */
  basePath?: string;
  /**
   * Service detail "Related services": drop this slug and show the services
   * that follow it in order, wrapping, up to `limit` (default 3).
   */
  excludeSlug?: string;
  limit?: number;
};

export function servicesAfter(services: readonly Service[], slug: string, limit = 3): Service[] {
  const start = services.findIndex((service) => service.slug === slug);
  if (start === -1) return services.slice(0, limit);
  const rotated = [...services.slice(start + 1), ...services.slice(0, start)];
  return rotated.slice(0, limit);
}

/**
 * Column rule (components.md G1): never leave an empty track. 3 items use 3
 * columns from md; 6 use 2 then 3; 4 or 5 use 2 from md; anything else 2 then 3.
 */
function gridColumns(count: number): string {
  if (count === 3) return "md:grid-cols-3";
  if (count === 4 || count === 5) return "md:grid-cols-2";
  return "md:grid-cols-2 lg:grid-cols-3";
}

/** Services (or solutions) as objects: bordered cards that invert to ink on hover and focus. */
export function ServiceGrid({ services, variant, basePath = "/services", excludeSlug, limit }: ServiceGridProps) {
  const list = excludeSlug ? servicesAfter(services, excludeSlug, limit) : services.slice(0, limit);
  if (list.length === 0) return null;

  if (variant === "list") {
    return (
      <Reveal as="ul" stagger className="flex flex-col gap-3 lg:gap-4">
        {list.map((service) => (
          <ServiceCard key={service.slug} service={service} index={service.order} basePath={basePath} variant="row" />
        ))}
      </Reveal>
    );
  }

  return (
    <Reveal as="ul" stagger className={cn("grid grid-cols-1 gap-3 lg:gap-4", gridColumns(list.length))}>
      {list.map((service) => (
        <ServiceCard key={service.slug} service={service} index={service.order} basePath={basePath} />
      ))}
    </Reveal>
  );
}

type ServiceCardProps = {
  service: Service;
  /** 1-based number shown as "01". */
  index: number;
  basePath?: string;
  /** "card" (default) or "row" (full width, title and summary side by side at lg, h2 title). */
  variant?: "card" | "row";
};

const inversion = cn(
  "group relative flex h-full rounded-panel border border-transparent bg-card text-card-foreground",
  "transition-colors duration-(--dur-base) ease-snap",
  "hover:border-ink hover:bg-ink hover:text-paper focus-visible:border-ink focus-visible:bg-ink focus-visible:text-paper",
);
const softOnInk = "transition-colors duration-(--dur-base) group-hover:text-ink-text-muted group-focus-visible:text-ink-text-muted";

/**
 * One service as an object (components.md G1). The title is the accessible
 * name; the summary and focus terms describe it; numeral and arrow are decorative.
 */
export function ServiceCard({ service, index, basePath = "/services", variant = "card" }: ServiceCardProps) {
  const titleId = `service-${variant}-${service.slug}`;
  const summaryId = `${titleId}-summary`;
  const termsId = `${titleId}-terms`;
  const terms = service.focusAreas && service.focusAreas.length > 0 ? service.focusAreas.join(" · ") : undefined;
  const describedBy = terms ? `${summaryId} ${termsId}` : summaryId;
  const numeral = (
    <span
      aria-hidden="true"
      className="font-display text-title text-signal-text tabular transition-colors duration-(--dur-base) group-hover:text-ember-glow group-focus-visible:text-ember-glow"
    >
      {indexLabel(index)}
    </span>
  );

  if (variant === "row") {
    return (
      <Link
        href={`${basePath}/${service.slug}`}
        aria-labelledby={titleId}
        aria-describedby={describedBy}
        className={cn(inversion, "flex-col gap-4 p-6 lg:grid lg:grid-cols-12 lg:items-start lg:gap-x-8 lg:p-8")}
      >
        <div className="flex items-start justify-between lg:col-span-1 lg:block">
          {numeral}
          <ArrowCircle className="lg:hidden" />
        </div>
        <h2 id={titleId} className="text-title lg:col-span-4">
          {service.title}
        </h2>
        <div className="lg:col-span-6">
          <p id={summaryId} className={cn("text-soft", softOnInk)}>
            {service.summary}
          </p>
          {terms ? (
            <p id={termsId} className={cn("mt-4 meta", softOnInk)}>
              {terms}
            </p>
          ) : null}
        </div>
        <ArrowCircle className="hidden justify-self-end lg:col-span-1 lg:inline-flex" />
      </Link>
    );
  }

  return (
    <Link
      href={`${basePath}/${service.slug}`}
      aria-labelledby={titleId}
      aria-describedby={describedBy}
      className={cn(inversion, "min-h-80 flex-col p-6 lg:min-h-90 lg:p-8")}
    >
      <div className="flex items-start justify-between">
        {numeral}
        <ArrowCircle />
      </div>
      <div aria-hidden="true" className="min-h-12 flex-1" />
      <h3 id={titleId} className="font-display text-title">
        {service.title}
      </h3>
      <p id={summaryId} className={cn("mt-3 text-soft", softOnInk)}>
        {service.summary}
      </p>
      {terms ? (
        <p id={termsId} className={cn("mt-5 meta", softOnInk)}>
          {terms}
        </p>
      ) : null}
    </Link>
  );
}
