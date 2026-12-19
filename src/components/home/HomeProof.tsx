import { ProofFeaturedRole } from "./ProofFeaturedRole";
import { ProofResources } from "./ProofResources";
import { ProofSkillPanel } from "./ProofSkillPanel";
import { ProofTestimonials } from "./ProofTestimonials";

/**
 * Home sections that mirror reference A's testimonials, case study, pricing block and
 * insights (docs/design/v2/kora-replica.md section 4a). Owner: the Home proof engineer.
 * HomeBody places these in order. Content: src/content/homeSample.ts.
 *
 * Production versus review mode (HS_REVIEW=1, development only):
 * - HomeTestimonials: sample photo panel, quotes and stats show only in review mode;
 *   the closing line with "Request talent" always shows.
 * - HomeFeaturedRole: sample role, review mode only (renders nothing in production).
 * - HomeSkillPanel: skill areas keep their C3 gate; nothing until areas are confirmed.
 * - HomeResources: real content, always shows.
 */
export function HomeTestimonials() {
  return <ProofTestimonials />;
}

export function HomeFeaturedRole() {
  return <ProofFeaturedRole />;
}

export function HomeSkillPanel() {
  return <ProofSkillPanel />;
}

export function HomeResources() {
  return <ProofResources />;
}
