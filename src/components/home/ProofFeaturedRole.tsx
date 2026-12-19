import type { LucideIcon } from "lucide-react";
import { homeFeaturedRole as f } from "@/content/homeSample";
import { jobTerms } from "@/content/jobs";
import { reveal } from "@/lib/content";
import { jobPath, locationLabel, postedLabel } from "@/lib/jobs";
import { Reveal } from "@/components/motion/Reveal";
import { Gate } from "@/components/sections/Unconfirmed";
import { ButtonLink } from "@/components/ui/button";
import { MediaSlot } from "@/components/ui/media-slot";
import { ProofDots, ProofInitial, metaIcons, proofIcons } from "./ProofIcons";

const usd = new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 });
const monthDay = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" });

/**
 * Reference A's case-study bento (kora-motion-and-flow.md row 6), carrying a featured
 * role: cream frame 1320 wide, radius 40, padding 10, 10px gaps. Left: title tile with
 * three meta rows, then two stat tiles (pay range, posted date). Right: skills and note
 * tile, image tile, full-width green button. SAMPLE: the first fixture job, review mode only.
 */
export function ProofFeaturedRole() {
  if (reveal(f) === null) return null;
  const job = f.job;
  const headingId = `${f.id}-heading`;
  const duration = job.duration ?? f.meta.permanent;
  const pay = job.pay
    ? { figure: `$${usd.format(job.pay.min)}–${usd.format(job.pay.max)}`, suffix: f.pay.unit[job.pay.unit] }
    : { figure: f.pay.none, suffix: "" };
  const posted = monthDay.format(new Date(`${job.postedAt}T00:00:00Z`));
  const skills = f.skills.items;
  const more = skills.length - f.skills.visible;

  const rows: { label: string; value: string; icon: LucideIcon }[] = [
    { label: f.meta.location, value: locationLabel(job), icon: metaIcons.location },
    { label: f.meta.engagement, value: jobTerms.engagement[job.engagementType], icon: metaIcons.engagement },
    { label: f.meta.duration, value: duration, icon: metaIcons.duration },
  ];

  return (
    <Gate block={f}>
      <section id={f.id} aria-labelledby={headingId} className="px-gutter py-section">
        <Reveal className="mx-auto flex max-w-page flex-col gap-2.5 overflow-clip rounded-panel bg-cream p-2.5 lg:flex-row">
          {/* Left column */}
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <div className="flex flex-col justify-center gap-10 rounded-lg bg-tile p-7.5 lg:h-87.5">
              <div className="flex flex-col gap-3.75">
                <p className="text-small text-grey">{f.eyebrow}</p>
                <h2 id={headingId} className="text-title text-ink">
                  {job.title}
                </h2>
              </div>
              <dl className="flex flex-col gap-5 pb-2.5">
                {rows.map((row) => (
                  <div key={row.label} className="grid grid-cols-2 items-center gap-5">
                    <dt className="inline-flex h-7.25 w-fit items-center gap-1.75 rounded-sm bg-cream py-0.5 pr-2.75 pl-0.5 text-small text-ink">
                      <span aria-hidden="true" className="inline-flex size-6.25 items-center justify-center rounded-full bg-white">
                        <row.icon size={17} strokeWidth={1.5} className="text-black" />
                      </span>
                      {row.label}
                    </dt>
                    <dd className="text-small text-grey">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="grid grid-cols-1 overflow-clip rounded-lg bg-tile sm:grid-cols-2 lg:h-62.5">
              <StatTile icon={proofIcons.pay} figure={pay.figure} suffix={pay.suffix} label={f.pay.label} />
              <StatTile
                icon={proofIcons.calendar}
                figure={posted}
                suffix=""
                label={postedLabel(job, f.today)}
                className="border-t border-hairline sm:border-t-0 sm:border-l"
              />
            </div>
          </div>

          {/* Right column */}
          <div className="flex min-w-0 flex-1 flex-col gap-2.5">
            <div className="flex flex-col overflow-clip rounded-lg bg-tile sm:flex-row lg:h-38.25">
              <div className="flex flex-1 flex-col gap-3.75 p-7.5">
                <h3 className="text-small text-ink">{f.skills.label}</h3>
                <ul className="flex flex-wrap gap-1.75">
                  {skills.slice(0, f.skills.visible).map((skill) => (
                    <li key={skill} className="inline-flex h-6.5 items-center rounded-sm bg-cream px-2.25 text-small text-ink">
                      {skill}
                    </li>
                  ))}
                  {more > 0 ? (
                    <li className="inline-flex h-6.5 items-center rounded-sm bg-ink px-2.25 text-small text-page">
                      <span aria-hidden="true">+{more}</span>
                      <span className="sr-only">{f.skills.moreLabel.replace("{n}", String(more))}</span>
                    </li>
                  ) : null}
                </ul>
              </div>
              <div aria-hidden="true" className="h-px w-full shrink-0 bg-glass-grey sm:h-auto sm:w-px" />
              <figure className="flex flex-1 flex-col gap-3.75 p-7.5">
                <div className="flex flex-col gap-2.5">
                  <span role="img" aria-label={f.note.ratingLabel}>
                    <ProofDots size={7} />
                  </span>
                  <blockquote className="text-small text-grey">
                    <p>{f.note.quote}</p>
                  </blockquote>
                </div>
                <figcaption className="flex items-center gap-2.25 text-small text-ink">
                  <ProofInitial name={f.note.name} size={21} />
                  {f.note.name}
                </figcaption>
              </figure>
            </div>

            <div className="relative h-60 overflow-clip rounded-lg lg:h-95.5">
              <MediaSlot slot={f.image} />
              <div aria-hidden="true" className="absolute inset-0 bg-ink opacity-30" />
            </div>

            <ButtonLink href={jobPath(job)} variant="accent" size="lg" className="w-full">
              {f.cta.label}
              <span className="sr-only">: {job.title}</span>
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    </Gate>
  );
}

function StatTile({
  icon: Icon,
  figure,
  suffix,
  label,
  className,
}: {
  icon: LucideIcon;
  figure: string;
  suffix: string;
  label: string;
  className?: string;
}) {
  return (
    <div className={`flex min-h-51.25 flex-col items-end justify-end gap-2.5 p-7.5 ${className ?? ""}`}>
      <span aria-hidden="true" className="inline-flex size-10.75 items-center justify-center rounded-lg bg-cream p-2.5">
        <Icon size={23} strokeWidth={1.5} className="text-black" />
      </span>
      <p className="flex min-h-34.25 w-full flex-col justify-between">
        <span className="flex items-start gap-1.5">
          <span className="text-panel whitespace-nowrap text-ink tabular">{figure}</span>
          {suffix ? <span className="text-menu text-ink">{suffix}</span> : null}
        </span>
        <span className="max-w-45 text-small text-grey">{label}</span>
      </p>
    </div>
  );
}
