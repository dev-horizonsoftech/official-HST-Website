import { describe, expect, it } from "vitest";
import { metadata } from "@/app/hire-talent/skill-areas/page";
import { skillAreasPageIndexable } from "@/content/nav";

/* The index gate is strict (review mode never makes the page indexable), so no env stub is needed. */
describe("skill-areas metadata", () => {
  it("is noindex while fewer than MIN_CONFIRMED_SKILL_AREAS areas are confirmed", () => {
    if (skillAreasPageIndexable()) expect(metadata.robots).toBeUndefined();
    else expect(metadata.robots).toMatchObject({ index: false });
  });
});
