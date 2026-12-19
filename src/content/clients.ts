import type { Gated } from "./types";

/**
 * Clients and industries for the client wall (sponsor 2026-12-19: "we need to show the logos").
 * CLAUDE.md rule 9: nothing here ships until the sponsor confirms it. A client renders in
 * production only when `confirmed` is true, its `confirm` note is deleted and `logo` names an
 * official brand file the sponsor supplied under /public/clients/. The wall is absent until at
 * least `MIN_CLIENTS_ON_WALL` clients pass. Review mode shows every name as a text wordmark,
 * tagged, so the layout and motion can be judged. No logo is downloaded from anywhere.
 */

export type Client = Gated & {
  name: string;
  /** Path under /public/clients/ (for example "/clients/name.svg"); empty until supplied. */
  logo: string;
  confirmed: boolean;
  /**
   * Sponsor 2026-12-19, for the demo only: shown in review mode as if real (no tag), still gated
   * off in production by `confirm`.
   */
  sample?: boolean;
  /** Demo mark, hot-linked from `REFERENCE_LOGO_BASE` while `useReferenceImages` is on. Never downloaded. */
  sampleLogo?: string;
};

export type Industry = Gated & { name: string; sample?: boolean };

/**
 * Sample marks for the demo (sponsor 2026-12-19), hot-linked from the reference site the sponsor
 * named while `useReferenceImages` (src/content/media.ts) is true. NOT licensed and not ours:
 * replace with the official brand files the sponsor supplies (`logo`) before launch.
 */
export const REFERENCE_LOGO_BASE = "https://rpatechnologyinc.com/logos/";

const CLIENT_CONFIRM = "sponsor to confirm Horizon Softech served this client and has permission to show the mark";
const INDUSTRY_CONFIRM = "sponsor to confirm Horizon Softech has served this industry";

/** Fewer confirmed clients than this and the wall does not render. */
export const MIN_CLIENTS_ON_WALL = 6;

export const clients: readonly Client[] = [
  { name: "Comerica", logo: "", confirmed: false, confirm: CLIENT_CONFIRM , sample: true, sampleLogo: "comerica.svg" },
  { name: "Citi", logo: "", confirmed: false, confirm: CLIENT_CONFIRM , sample: true, sampleLogo: "citi.svg" },
  { name: "Morgan Stanley", logo: "", confirmed: false, confirm: CLIENT_CONFIRM , sample: true, sampleLogo: "morgan-stanley.svg" },
  { name: "Equifax", logo: "", confirmed: false, confirm: CLIENT_CONFIRM , sample: true, sampleLogo: "equifax.svg" },
  { name: "Citizens Bank", logo: "", confirmed: false, confirm: CLIENT_CONFIRM , sample: true, sampleLogo: "citizens-bank.svg" },
  { name: "Cognizant", logo: "", confirmed: false, confirm: CLIENT_CONFIRM , sample: true, sampleLogo: "cognizant.svg" },
  { name: "CSC", logo: "", confirmed: false, confirm: CLIENT_CONFIRM , sample: true, sampleLogo: "csc.svg" },
  { name: "Tech Mahindra", logo: "", confirmed: false, confirm: CLIENT_CONFIRM , sample: true, sampleLogo: "tech-mahindra.svg" },
  { name: "USAA", logo: "", confirmed: false, confirm: CLIENT_CONFIRM , sample: true },
];

/** Proposed from the client names above; every one waits on the sponsor. */
export const industries: readonly Industry[] = [
  { name: "Banking and financial services", confirm: INDUSTRY_CONFIRM, sample: true },
  { name: "Insurance", confirm: INDUSTRY_CONFIRM, sample: true },
  { name: "Consumer credit and data", confirm: INDUSTRY_CONFIRM, sample: true },
  { name: "IT services and consulting", confirm: INDUSTRY_CONFIRM, sample: true },
];

/** Copy for the wall and the industries cells. */
export const clientWall = {
  home: { id: "clients-title", label: "Clients", heading: "Teams we have placed IT professionals with" },
  about: {
    id: "about-clients-title",
    label: "Clients",
    heading: "Companies we have worked with",
    // True by construction: a mark renders only once the sponsor confirms the client and the permission.
    blurb: "Each mark is shown with the company's permission.",
  },
  industries: { id: "industries-title", label: "Industries", heading: "Industries we have served" },
  /** Accessible name of the announced client list. */
  listLabel: "Clients",
  /** Review-mode tag on a name that is not confirmed. */
  unconfirmedLabel: "Unconfirmed",
  pause: { pause: "Pause logo motion", play: "Play logo motion" },
} as const;
