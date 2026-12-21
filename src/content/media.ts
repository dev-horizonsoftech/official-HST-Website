/**
 * Image slots (kora-replica.md sections 6 and 4a). One named slot per photograph.
 *
 * By the sponsor's decision (kora-replica.md 4a, 2026-11-25: a sample build), every
 * slot shows reference A's own image, hot-linked from its original URL, in every build,
 * while `useReferenceImages` is true. Nothing is downloaded into the repo. These are NOT
 * licensed assets: before the site is published as Horizon's real site, set
 * `useReferenceImages` to false and add licensed files (`licensed`) under /public/images.
 * With neither, a slot renders the CSS colour-field artwork.
 */
export const useReferenceImages = true;

export type MediaSlotName =
  | "hero"
  | "cta"
  | "model-contract"
  | "model-contract-to-hire"
  | "model-direct-hire"
  | "process"
  | "seekers"
  | "testimonials"
  | "featured"
  | "resource-1"
  | "resource-2"
  | "about-hero"
  | "about-story-1"
  | "about-story-2"
  | "about-story-3"
  | "team-1"
  | "team-2"
  | "team-3"
  | "team-4"
  | "team-5"
  | "team-6";

export type MediaEntry = {
  /** Alt text. Empty string when the image is decorative (the photo behind the hero). */
  alt: string;
  /** Path under /public, e.g. "/images/hero.jpg", once a licensed file exists. */
  licensed?: string;
  /** Intrinsic size of the source, for layout stability. */
  width: number;
  height: number;
};

export const media: Record<MediaSlotName, MediaEntry> = {
  hero: { alt: "", width: 1400, height: 787 },
  cta: { alt: "", width: 1400, height: 787 },
  "model-contract": { alt: "", width: 1200, height: 800 },
  "model-contract-to-hire": { alt: "", width: 1200, height: 800 },
  "model-direct-hire": { alt: "", width: 1200, height: 800 },
  process: { alt: "", width: 1200, height: 800 },
  seekers: { alt: "", width: 1200, height: 800 },
  testimonials: { alt: "", width: 1400, height: 760 },
  featured: { alt: "", width: 1200, height: 800 },
  "resource-1": { alt: "", width: 826, height: 1102 },
  "resource-2": { alt: "", width: 826, height: 1102 },
  /* About page (HS-052): hero, the three story photos, and six sample-team portraits. */
  "about-hero": { alt: "", width: 1400, height: 860 },
  "about-story-1": { alt: "A colleague standing at a desk in a glass-walled office.", width: 1320, height: 1124 },
  "about-story-2": { alt: "Two colleagues talking at an office table.", width: 1310, height: 982 },
  "about-story-3": { alt: "Two colleagues at a desk in a bright office.", width: 1310, height: 982 },
  "team-1": { alt: "", width: 160, height: 160 },
  "team-2": { alt: "", width: 160, height: 160 },
  "team-3": { alt: "", width: 160, height: 160 },
  "team-4": { alt: "", width: 160, height: 160 },
  "team-5": { alt: "", width: 160, height: 160 },
  "team-6": { alt: "", width: 160, height: 160 },
};

const REFERENCE_BASE = "https://framerusercontent.com/images/";

/** Reference A's image file per slot (kora-replica.md sections 6 and 4a). */
const referenceFiles: Record<MediaSlotName, string> = {
  hero: "IaiFRY4S4OYymE10NQ9ipQb5dwc.jpg",
  cta: "YLqSXPwuRjvZniqgw49AQYJMSzM.png",
  "model-contract": "OqCGYrjHIzy11F9CWaDgfYAzKQ.jpg",
  "model-contract-to-hire": "Xg3naOB3jlkrgVdI79zfTGmUpxo.jpg",
  "model-direct-hire": "3NdwQXmM1SRuYwMwOwL4wEa9Y.jpg",
  process: "38NpwzghYIptRRbFZ6Soejx3wVY.jpeg",
  seekers: "vJ0BOWZIknJPSUQfc9t1XTrJIE.jpeg",
  testimonials: "F1UsC3Qy2MBxr7spZdOv8SWIZpQ.jpg",
  featured: "qWS4BiNWHU6BsV03nquz3LOXcM.jpeg",
  "resource-1": "ZUKAuHzqrTMon49eyQdZ9vuSDfY.jpeg",
  "resource-2": "IXWqaCHPbvPQKcyZ9Mch2cWh9hU.jpg",
  "about-hero": "3beBMzMms4PiDEE80T3VPXN7FoE.jpg",
  "about-story-1": "DczfUPHFJwtBAhU9Ab1X68Glg.jpg",
  "about-story-2": "eVUJNyjJhxR10nfVGCa4oIhTCcE.jpg",
  "about-story-3": "XV4YnqughlDjgvzzkHLMNN6HQ10.jpg",
  "team-1": "ptzdfa8kamllLFJeEJ6fpHyKaQ.jpg",
  "team-2": "gU8yKC3ZiCyONDaKr0hgrinSY5U.jpg",
  "team-3": "akJQe3BhYVaYiW8D7XTtFNAS2A.jpg",
  "team-4": "gJRsKq8nmNa966w6uRWMJoB7p90.jpg",
  "team-5": "vT4xPYmbaRCnYfkKyzUAbKKiR0.jpg",
  "team-6": "HSDuVqMhSgRPV5plzbPZvxsh3c.jpg",
};

/**
 * Home hero background video (HS-057; hero-motion-spec.md section 1): the reference
 * hero's own file, 1920x1080, 20 s, H.264, hot-linked from its original URL while
 * `useReferenceImages` is true. Nothing is downloaded into the repo. This is NOT a
 * licensed asset: it belongs to the template's maker. Before the site is published as
 * Horizon's real site, set `useReferenceImages` to false (the hero then shows the plain
 * night surface) or add a licensed file under /public (`licensed`).
 */
export const heroVideo: { licensed?: string; width: number; height: number } = { width: 1920, height: 1080 };

const REFERENCE_HERO_VIDEO = "https://framerusercontent.com/assets/9PJB6pimDu8LsjZi85rDKOpOc.mp4";

/** The hero video URL, or undefined for the plain night surface. A licensed file always wins. */
export function heroVideoSource(useReference: boolean = useReferenceImages): string | undefined {
  return heroVideo.licensed ?? (useReference ? REFERENCE_HERO_VIDEO : undefined);
}

/**
 * Home body loops (HS-060; body-spec.md B and F): the reference's S8 split video and its S14
 * band video, hot-linked from their original URLs while `useReferenceImages` is true. Nothing
 * is downloaded into the repo. These are NOT licensed assets: they belong to the template's
 * maker (replacement ticket HS-066). With the flag off and no `licensed` file, block B shows a
 * night-2 panel with grain and block F the plain night band.
 */
export type SectionVideoName = "models" | "close";

export const sectionVideos: Record<SectionVideoName, { licensed?: string; width: number; height: number }> = {
  models: { width: 1920, height: 1205 },
  close: { width: 1920, height: 1205 },
};

const referenceSectionVideos: Record<SectionVideoName, string> = {
  models: "https://framerusercontent.com/assets/xe0nnuNjChbThpMstFBYHkvU.webm",
  close: "https://framerusercontent.com/assets/mrfM4qJCACQcDJEwDRBFRRkV9Uo.webm",
};

/** A Home body loop's URL, or undefined for its fallback. A licensed file always wins. */
export function sectionVideoSource(name: SectionVideoName, useReference: boolean = useReferenceImages): string | undefined {
  return sectionVideos[name].licensed ?? (useReference ? referenceSectionVideos[name] : undefined);
}

/**
 * Home block D row pictures (HS-073; anim-audit/motion-audit.md section 1): the reference's own
 * 1920 x 1205 hover pictures, one per job-seeker row (keyed by the row's `icon` in home.ts),
 * hot-linked while `useReferenceImages` is true. Nothing is downloaded into the repo. These are
 * NOT licensed assets: they belong to the template's maker (replacement ticket HS-066). With
 * the flag off and no `licensed` file, a row has no picture.
 */
export type SeekerRowKey = "search" | "resume" | "faq" | "shield";

export const seekerRowPictures: Record<SeekerRowKey, { licensed?: string; width: number; height: number }> = {
  search: { width: 1920, height: 1205 },
  resume: { width: 1920, height: 1205 },
  faq: { width: 1920, height: 1205 },
  shield: { width: 1920, height: 1205 },
};

const referenceRowPictures: Record<SeekerRowKey, string> = {
  search: "cXpK91f98xzxXo2eBXO917R1c.png",
  resume: "gun6V1MLmMp8XY0hv2KMfs1th4A.png",
  faq: "CBRoeAHq2NW2loipMylPIKisfg.png",
  shield: "2J86IufU7HsGsWmOgdkU7asaFA.png",
};

/** A row's hover picture URL, or undefined for none. A licensed file always wins. */
export function seekerRowPicture(key: SeekerRowKey, useReference: boolean = useReferenceImages): string | undefined {
  return seekerRowPictures[key].licensed ?? (useReference ? REFERENCE_BASE + referenceRowPictures[key] : undefined);
}

/**
 * The image URL a slot renders, or undefined for the colour-field fallback.
 * A licensed file always wins; reference images only while `useReference` is true.
 */
export function mediaSource(slot: MediaSlotName, useReference: boolean = useReferenceImages): string | undefined {
  return media[slot].licensed ?? (useReference ? REFERENCE_BASE + referenceFiles[slot] : undefined);
}

/**
 * Night menu pictures (HS-077; round3/spec.md section 2, direction.md 7a): the reference's
 * dot-field picture behind the left half and its building photograph in the bottom-right
 * panel, hot-linked while `useReferenceImages` is true. Nothing is downloaded into the repo.
 * These are NOT licensed assets: they belong to the template's maker (replacement ticket
 * HS-066). With the flag off and no `licensed` file, both panels are night with grain.
 */
export type MenuPictureName = "statement" | "building";

export const menuPictures: Record<MenuPictureName, { licensed?: string; width: number; height: number }> = {
  statement: { width: 720, height: 452 },
  building: { width: 720, height: 540 },
};

const referenceMenuPictures: Record<MenuPictureName, string> = {
  statement: "UCTe6NAy5D1bU0Z5M5DI4ZatcSU.png",
  building: "IWELMcpDFHIDozbZTATpQu2f8.jpg",
};

/** A menu picture's URL, or undefined for the night fallback. A licensed file always wins. */
export function menuPicture(name: MenuPictureName, useReference: boolean = useReferenceImages): string | undefined {
  // The CDN's own scale-down parameter: the building file is 5315 px wide at full size.
  return menuPictures[name].licensed ?? (useReference ? `${REFERENCE_BASE}${referenceMenuPictures[name]}?scale-down-to=1024` : undefined);
}

/**
 * About page pictures (sponsor 2026-12-19; .gstack/browse-reports/2026-12-19-armory-about/spec.md):
 * the reference About page's four hero-strip photographs, its four portraits (used only as
 * sample imagery in the "work with us" block: no names, no titles, not our staff). Hot-linked while `useReferenceImages`
 * is true; nothing is downloaded into the repo. NOT licensed assets: they belong to the
 * template's maker (replacement ticket HS-066). With the flag off and no `licensed` file, the
 * strip, the portraits and the picture are absent and their cells show the plain surface.
 */
export type AboutPictureName =
  | "strip-1"
  | "strip-2"
  | "strip-3"
  | "strip-4"
  | "portrait-1"
  | "portrait-2"
  | "portrait-3"
  | "portrait-4";

export const aboutPictures: Record<AboutPictureName, { licensed?: string; width: number; height: number }> = {
  "strip-1": { width: 600, height: 400 },
  "strip-2": { width: 600, height: 400 },
  "strip-3": { width: 600, height: 400 },
  "strip-4": { width: 600, height: 400 },
  "portrait-1": { width: 360, height: 420 },
  "portrait-2": { width: 360, height: 420 },
  "portrait-3": { width: 360, height: 420 },
  "portrait-4": { width: 360, height: 420 },
};

const referenceAboutPictures: Record<AboutPictureName, string> = {
  "strip-1": "PyrgbIwjD0R8PqOfZt2t4AeYjLk.jpg",
  "strip-2": "HWaOf3yfKX1yvbcqbwr5TcT3aN4.jpg",
  "strip-3": "Yu52cuR8rXlt0dMZtOxc8V6PvMg.jpg",
  "strip-4": "boDMy8yYOr2THDtpReC0JaqPR4.jpg",
  "portrait-1": "8k7FcfFSjgocOslFu94p0ih1UY.png",
  "portrait-2": "FnCj7jgTvcpKSt0CUVIqbyiS9o.png",
  "portrait-3": "BbqpJjnldDFDulJFBarqs7wJpFk.png",
  "portrait-4": "OrsgMbvM0AZiEvhgHFZUJM2g.png",
};

/** An About picture's URL, or undefined for its fallback. A licensed file always wins. */
export function aboutPicture(name: AboutPictureName, useReference: boolean = useReferenceImages): string | undefined {
  // The CDN's own scale-down parameter: the source files are several thousand pixels wide.
  return aboutPictures[name].licensed ?? (useReference ? `${REFERENCE_BASE}${referenceAboutPictures[name]}?scale-down-to=1024` : undefined);
}
