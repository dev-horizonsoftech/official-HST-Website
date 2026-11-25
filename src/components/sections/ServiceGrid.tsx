import Link from "next/link";
import type { Service } from "@/content/types";
import { indexLabel } from "@/lib/content";
import { Reveal } from "@/components/motion/Reveal";
import { Arrow } from "@/components/ui/arrow";
import { IndexNumeral } from "./Eyebrow";

type ServiceGridProps = {
  services: readonly Service[];
  /** "cards" (Home, related services) or "list" (Services index rows with h2 titles). */
  variant: "cards" | "list";
  /** Visual-only label on each card's arrow (the title is the accessible name). */
  linkLabel: string;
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

const servicePath = (service: Service) => `/services/${service.slug}`;

/** The six services as ruled cards or full-width rows. Numerals follow the service order. */
export function ServiceGrid({ services, variant, linkLabel, excludeSlug, limit }: ServiceGridProps) {
  const list = excludeSlug ? servicesAfter(services, excludeSlug, limit) : services.slice(0, limit);

  if (variant === "list") {
    return (
      <Reveal as="ul" stagger itemClassName="border-t border-border last:border-b">
        {list.map((service) => (
          <ServiceRow key={service.slug} service={service} linkLabel={linkLabel} />
        ))}
      </Reveal>
    );
  }

  return (
    <Reveal as="ul" stagger className="grid grid-cols-1 gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">
      {list.map((service) => (
        <ServiceCard key={service.slug} service={service} index={service.order} linkLabel={linkLabel} />
      ))}
    </Reveal>
  );
}

type ServiceCardProps = {
  service: Service;
  /** 1-based number shown as "01". */
  index: number;
  linkLabel: string;
};

/**
 * Ruled card, one link. The title is the accessible name; the summary is the
 * description; the arrow label is visual only.
 */
export function ServiceCard({ service, index, linkLabel }: ServiceCardProps) {
  const titleId = `service-card-${service.slug}`;
  const summaryId = `${titleId}-summary`;

  return (
    <Link
      href={servicePath(service)}
      aria-labelledby={titleId}
      aria-describedby={summaryId}
      data-motion="transform"
      className="group relative block h-full border-t border-border pt-6"
    >
      <EmberBar />
      <IndexNumeral>{indexLabel(index)}</IndexNumeral>
      <h3 id={titleId} className="mt-6">
        {service.title}
      </h3>
      <p id={summaryId} className="mt-3 text-soft">
        {service.summary}
      </p>
      <span aria-hidden="true" className="mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-medium">
        {linkLabel}
        <Arrow className="group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

function ServiceRow({ service, linkLabel }: { service: Service; linkLabel: string }) {
  const titleId = `service-row-${service.slug}`;
  const summaryId = `${titleId}-summary`;

  return (
    <Link
      href={servicePath(service)}
      aria-labelledby={titleId}
      aria-describedby={summaryId}
      data-motion="transform"
      className="group relative grid grid-cols-4 gap-x-4 py-8 md:grid-cols-8 md:gap-x-6 lg:grid-cols-12 lg:gap-x-8 lg:py-10"
    >
      <EmberBar />
      <IndexNumeral className="col-span-4 md:col-span-1 md:pt-3">{indexLabel(service.order)}</IndexNumeral>
      <h2 id={titleId} className="col-span-4 mt-3 md:col-span-7 md:mt-0 lg:col-span-5">
        {service.title}
      </h2>
      <p
        id={summaryId}
        className="col-span-4 mt-3 text-soft md:col-span-7 md:col-start-2 lg:col-span-5 lg:col-start-7 lg:mt-0 lg:pt-2"
      >
        {service.summary}
      </p>
      <span
        aria-hidden="true"
        className="col-span-4 mt-5 inline-flex items-center gap-2 text-[0.9375rem] font-medium md:col-span-7 md:col-start-2 lg:col-span-1 lg:col-start-12 lg:mt-0 lg:justify-self-end lg:pt-3"
      >
        <span className="lg:sr-only">{linkLabel}</span>
        <Arrow className="group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

/** 2px ember bar that draws over the top rule on hover. */
function EmberBar() {
  return (
    <span
      aria-hidden="true"
      className="absolute inset-x-0 -top-px h-0.5 origin-left scale-x-0 bg-signal transition-transform duration-(--dur-base) ease-out group-hover:scale-x-100"
    />
  );
}
