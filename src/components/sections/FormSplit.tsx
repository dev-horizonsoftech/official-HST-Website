import type { ReactNode } from "react";
import {
  BlockHead,
  Hairlines,
  toneClass,
  type Tone,
} from "@/components/home/night/Block";
import { Grain } from "@/components/home/night/Grain";
import { HeroMotionProvider } from "@/components/home/NightHeroMotion";
import { nightFormVars } from "@/components/forms/FormField";
import { cn } from "@/lib/utils";

type FormSplitProps = {
  /** id of the h2; the section is labelled by it. */
  id: string;
  /** Optional id on the section itself, for in-page links such as `#form`. */
  anchor?: string;
  /** Mono section label above the h2. */
  label: string;
  title: string;
  blurb?: ReactNode;
  /** Intro and contact details under the head (left half). */
  aside?: ReactNode;
  /** The form (right half, columns 3 to 4). */
  children: ReactNode;
  /** Forms sit on day (pages.md section 2, "Rhythm"); night is available for a form on a night band. */
  tone?: Tone;
};

/**
 * FormSplit (docs/design/v3/pages.md section 1.5): a v3 section on the 4-column grid. Left half:
 * the `BlockHead` and the intro and contact details; right half, columns 3 to 4: the form, whose
 * fields take the section's surface. Grain over the content and the 25/50/75% hairlines as every
 * v3 block. Stacked under 1024: head, details, then the form. Logic, schema and actions live in
 * the form component passed as children and are unchanged.
 */
export function FormSplit({
  id,
  anchor,
  label,
  title,
  blurb,
  aside,
  children,
  tone = "day",
}: FormSplitProps) {
  return (
    <section
      id={anchor}
      aria-labelledby={id}
      data-theme={tone}
      className={cn(toneClass[tone], tone === "night" && nightFormVars)}
    >
      {/* Without JavaScript the head's entrance never runs, so it renders at rest. */}
      <noscript>
        <style>
          {"[data-load-in]{opacity:1!important;transform:none!important}"}
        </style>
      </noscript>
      <Hairlines tone={tone} />
      <HeroMotionProvider>
        <div className="grid gap-14 px-5 pt-24 pb-24 md:px-6 md:pt-30 md:pb-30 lg:grid-cols-4 lg:gap-0 lg:px-0 lg:pt-[160px] lg:pb-[160px]">
          <div className="lg:col-span-2 lg:pr-10 lg:pl-10">
            <BlockHead
              id={id}
              tone={tone}
              label={label}
              title={title}
              blurb={blurb}
            />
            {aside ? <div className="mt-10 lg:mt-14">{aside}</div> : null}
          </div>
          <div className="lg:col-span-2 lg:pr-10 lg:pl-10">{children}</div>
        </div>
      </HeroMotionProvider>
      <Grain />
    </section>
  );
}
