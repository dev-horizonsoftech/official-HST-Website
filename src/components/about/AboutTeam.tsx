import { aboutTeam } from "@/content/aboutPeople";
import { revealed, revealFact } from "@/lib/content";
import { cn } from "@/lib/utils";
import { TwoToneHeading } from "@/components/home/TwoToneHeading";
import { UnconfirmedTag } from "@/components/sections";
import { ButtonLink } from "@/components/ui/button";
import { MediaSlot } from "@/components/ui/media-slot";
import { TeamList } from "./TeamList";

/**
 * About, section 4 (HS-052): reference A's green team panel, measured live.
 * 1440: panel inset 20, radius 40, padding 120 40; 80px two-tone h2 (750 wide);
 * 80 below, six 100px rows in two columns (gap 15 by 30) that open a member dialog;
 * 80 below, an 847x564 photo (radius 30) with the 45px heading, 17px line and dark
 * pill bottom aligned beside it. 390: inset 10, padding 60 20, 35px h2, one column
 * of 80px rows, photo 330x220 with the text under it.
 *
 * Text on the green is ink, the second tone ink at 70% (3.9:1, the heading is 35px
 * and up) and small text ink at 80% (4.85:1): the reference's white fails (2.2:1).
 *
 * The team (heading and rows) is sample content under C15 and shows only in review
 * mode. In production the panel holds the join block alone, whose heading becomes
 * the section's h2.
 */
export function AboutTeam() {
  const heading = revealFact(aboutTeam.heading);
  const members = revealed(aboutTeam.members);
  const showTeam = Boolean(heading) && members.length > 0;
  const { join } = aboutTeam;
  const headingId = `${aboutTeam.id}-heading`;
  const joinId = `${aboutTeam.id}-join-heading`;
  const JoinHeading = showTeam ? "h3" : "h2";

  return (
    <section
      id={aboutTeam.id}
      aria-labelledby={showTeam ? headingId : joinId}
      className="relative z-10 panel-frame bg-green px-5 py-section-sm text-ink lg:px-[calc(var(--spacing-gutter)-var(--spacing-frame))] lg:py-section"
    >
      <div className="mx-auto max-w-page">
        {showTeam && heading ? (
          <>
            {heading.unconfirmed ? <UnconfirmedTag className="mb-3" /> : null}
            <TwoToneHeading
              id={headingId}
              text={heading.value}
              restClassName="text-ink/70"
              className="max-w-187.5 text-h2"
            />
            <TeamList
              className="mt-7.5 lg:mt-20"
              closeLabel={aboutTeam.dialog.closeLabel}
              members={members.map((member) => ({
                name: member.name,
                role: member.role,
                bio: member.bio,
                portrait: member.portrait,
                unconfirmed: member.confirm !== undefined,
              }))}
            />
          </>
        ) : null}

        <div className={cn("grid gap-7.5 lg:grid-cols-[847fr_423fr] lg:items-end lg:gap-12.5", showTeam && "mt-7.5 lg:mt-20")}>
          <div className="aspect-[3/2] overflow-clip rounded-lg lg:aspect-[847/564]">
            <MediaSlot slot={join.image} />
          </div>
          <div data-reveal="up" className="flex max-w-105.75 flex-col items-start">
            <JoinHeading id={joinId} className="text-heading-lg">
              {join.heading}
            </JoinHeading>
            <p className="mt-5 text-body text-ink/80 lg:text-lead">{join.body}</p>
            <ButtonLink href={join.cta.href} variant="primary" className="mt-5 lg:mt-7.5">
              {join.cta.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
