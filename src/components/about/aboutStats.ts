import { about } from "@/content/about";
import { engagementModels } from "@/content/engagementModels";
import { MIN_CONFIRMED_SKILL_AREAS, skillAreas } from "@/content/skillAreas";
import type { FactItem } from "@/content/types";
import { shown } from "@/lib/content";

/**
 * The About figure row (HS-052), in reference order: founding year (gated, C4), the
 * number of engagement models shown, and the skill-area count. The count keeps the
 * C3 rule the old "At a glance" list had: a plain figure once 3+ areas are confirmed,
 * otherwise a gated figure (the total) that only review mode reveals.
 * Render each value through `revealFact`; a figure with no visible value is dropped,
 * so a label never shows without its figure.
 */
export function aboutStats(): FactItem[] {
  const { stats } = about;
  const confirmedAreas = shown(skillAreas).length;
  const areas: FactItem["value"] =
    confirmedAreas >= MIN_CONFIRMED_SKILL_AREAS
      ? String(confirmedAreas)
      : { value: String(skillAreas.length), confirm: "C3: count of confirmed skill areas" };

  return [
    stats.founded,
    { label: stats.modelsLabel, value: String(shown(engagementModels).length) },
    { label: stats.skillAreasLabel, value: areas },
  ];
}
