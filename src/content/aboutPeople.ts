import { about } from "./about";
import type { TwoTone } from "./home";
import { jobSeekers } from "./jobSeekers";
import type { MediaSlotName } from "./media";
import type { Gated } from "./types";

/**
 * About, sections 3 and 4 (HS-052): reference A's values cards, philosophy block,
 * green team panel and join block. The values copy itself is `about.principles`
 * (docs/copy-v2/company.md, "How we behave"); this file adds only what the layout
 * needs on top of it.
 *
 * SAMPLE CONTENT. Horizon has no confirmed leadership content (content request C15),
 * so the team heading, every team row and the philosophy paragraph carry a confirm
 * note: they show only in local review mode (HS_REVIEW=1, development) and never in
 * a production build. The text reads as sample on purpose. Never write a realistic
 * fake person here. Replace with approved content and delete the note to ship.
 *
 * Real content (no note): the philosophy chip label, and the join block, which is
 * the job seeker resume prompt from jobSeekers.ts (docs/copy-v2/jobs.md, section 5).
 */
const SAMPLE = "sample content";

/** Line icons for the four values cards, by meaning. Rendered as lucide icons in the component. */
export type ValueIcon = "facts" | "reply" | "real" | "honest";

/** Icon per principle, keyed by the principle's title in about.ts. */
const valueIcons: Record<(typeof about.principles.items)[number]["title"], ValueIcon> = {
  "We tell candidates the facts": "facts",
  "We answer every request": "reply",
  "We post real roles": "real",
  "We say what we cannot do": "honest",
};

/** The icon key for a principle title (a title with no key gets the facts icon). */
export function valueIcon(title: string): ValueIcon {
  return (valueIcons as Record<string, ValueIcon>)[title] ?? "facts";
}

export type TeamMember = Gated & {
  name: string;
  role: string;
  /** Opens in the member dialog. Max 280 characters (company.md, section 5). */
  bio: string;
  portrait: MediaSlotName;
};

const sampleMember = (portrait: MediaSlotName): TeamMember => ({
  name: "Team member name",
  role: "Role title",
  bio: "Sample bio. Replace with this person's approved biography, two sentences at most, before launch.",
  portrait,
  confirm: SAMPLE,
});

export const aboutValues = {
  /** Philosophy block: chip label (company.md calls the section "How we behave"), statement, paragraph. */
  philosophy: {
    chip: "How we behave",
    statement: about.principles.intro,
    /** No approved copy has a line for this slot. */
    paragraph: {
      value: "Sample supporting paragraph. Replace with approved copy that expands on the statement before launch.",
      confirm: SAMPLE,
    },
  },
} as const;

export const aboutTeam = {
  id: "team",
  /** company.md section 5 heading "Leadership" [confirm: C15]; the second tone is sample. */
  heading: {
    value: { lead: "Leadership", rest: "Sample second line." } satisfies TwoTone,
    confirm: "C15: leadership names, titles and bios",
  },
  members: [
    sampleMember("team-1"),
    sampleMember("team-2"),
    sampleMember("team-3"),
    sampleMember("team-4"),
    sampleMember("team-5"),
    sampleMember("team-6"),
  ] satisfies TeamMember[],
  /** Member dialog chrome. */
  dialog: {
    closeLabel: "Close",
  },
  /** Join block: real job seeker content, shown in every build. */
  join: {
    image: "seekers" satisfies MediaSlotName,
    heading: jobSeekers.list.resumePrompt.heading,
    body: jobSeekers.list.resumePrompt.body,
    cta: jobSeekers.list.resumePrompt.action,
  },
} as const;
