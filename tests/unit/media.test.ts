import { describe, expect, it } from "vitest";
import { media, mediaSource, useReferenceImages, type MediaSlotName } from "@/content/media";

const REFERENCE_HOST = "framerusercontent.com";
const slots = Object.keys(media) as MediaSlotName[];

describe("media slots (kora-replica.md sections 6 and 4a)", () => {
  it("defines the named slots (Home, then About from HS-052)", () => {
    expect(slots.sort()).toEqual(
      [
        "about-hero",
        "about-story-1",
        "about-story-2",
        "about-story-3",
        "team-1",
        "team-2",
        "team-3",
        "team-4",
        "team-5",
        "team-6",
        "cta",
        "featured",
        "hero",
        "model-contract",
        "model-contract-to-hire",
        "model-direct-hire",
        "process",
        "resource-1",
        "resource-2",
        "seekers",
        "testimonials",
      ].sort(),
    );
  });

  it("with the switch off, no slot resolves to the reference host", () => {
    for (const slot of slots) {
      const src = mediaSource(slot, false);
      expect(src === undefined || !src.includes(REFERENCE_HOST)).toBe(true);
    }
  });

  it("with the switch on, every slot resolves to an https image", () => {
    for (const slot of slots) {
      expect(mediaSource(slot, true)).toMatch(/^(https:\/\/|\/images\/)/);
    }
  });

  it("licensed files are local paths under /images", () => {
    for (const slot of slots) {
      const file = media[slot].licensed;
      if (file) expect(file.startsWith("/images/")).toBe(true);
    }
  });

  it("the reference-image switch is a boolean constant (flip to false before publishing)", () => {
    expect(typeof useReferenceImages).toBe("boolean");
  });
});
