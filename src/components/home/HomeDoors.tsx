import { company } from "@/content/company";
import { home, type GatedLink } from "@/content/home";
import type { Link } from "@/content/types";
import { reveal } from "@/lib/content";
import { DoorsScene } from "./DoorsScene";

/** A gated link resolves to itself once confirmed (or in review mode), else to its fallback. */
export function resolveLinks(links: readonly GatedLink[]): Link[] {
  return links.flatMap((link) => {
    if (reveal(link) !== null) return [{ label: link.label, href: link.href }];
    return link.fallback ? [link.fallback] : [];
  });
}

/** 1d. The two doors as reference A's pinned before/after scene. */
export function HomeDoors() {
  const { doors } = home;
  return (
    <DoorsScene
      id={doors.id}
      heading={doors.heading}
      brand={company.name}
      employer={{ ...doors.employer, links: resolveLinks(doors.employer.links) }}
      seeker={{ ...doors.seeker, links: resolveLinks(doors.seeker.links) }}
    />
  );
}
