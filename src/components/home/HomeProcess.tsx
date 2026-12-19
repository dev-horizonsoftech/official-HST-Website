import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { company } from "@/content/company";
import { process as hiringProcess } from "@/content/hireTalent";
import { home } from "@/content/home";
import { resolveText, shown } from "@/lib/content";
import { Wordmark } from "@/components/layout/Wordmark";
import { ArrowLink } from "@/components/ui/arrow-link";
import { MediaSlot } from "@/components/ui/media-slot";
import { ProcessAccordion } from "./ProcessAccordion";
import { TwoToneHeading } from "./TwoToneHeading";

/**
 * 3. Process, as reference A's "How we work" block (measured live): two-tone 80px
 * h2 (850 wide), 20px grey lead (500 wide), 80px to the accordion tray; 10px below
 * it the 1320x742 photo panel (radius 40, 20% dark overlay, glass circle in the
 * middle, 60px title and line bottom left at 50px); 80px below that the 45px
 * two-tone h3 statement (650 wide), here the solutions teaser with its link.
 * The reference's three-benefit tile is omitted (no confirmed lines).
 */
export function HomeProcess() {
  const { process: copy, solutions } = home;
  const steps = shown(hiringProcess.generic).map((step) => ({ title: step.title, body: resolveText(step.body) }));

  return (
    <section aria-labelledby={`${copy.id}-heading`} className="relative z-10 bg-page px-gutter py-section">
      <div className="mx-auto flex max-w-page flex-col gap-2.5">
        <div className="flex flex-col gap-20">
          <div>
            <TwoToneHeading id={`${copy.id}-heading`} text={copy.heading} className="max-w-212.5 text-h2 text-ink" />
            <p className="mt-7.5 max-w-125 text-lead-hero text-grey">{copy.intro}</p>
          </div>
          <ProcessAccordion id={copy.id} label={copy.stepLabel} steps={steps} />
        </div>

        <Link
          href={copy.panel.href}
          className="group/panel relative isolate block h-120 overflow-clip rounded-panel bg-ink text-tile lg:h-185.5"
        >
          <MediaSlot slot="process" className="absolute inset-0 -z-20" />
          <span aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/20" />
          <Wordmark name={company.name} variant="on-ink" className="absolute top-7.5 left-7.5 md:top-12.5 md:left-12.5" />
          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 grid size-20 -translate-1/2 place-items-center rounded-full bg-glass p-2.5 backdrop-blur-[10px] transition-transform duration-(--dur-base) ease-snap motion-safe:group-hover/panel:scale-110"
          >
            <ArrowUpRight className="size-10" strokeWidth={1.5} />
          </span>
          <span className="absolute inset-x-7.5 bottom-7.5 flex flex-col gap-2.5 md:inset-x-12.5 md:bottom-12.5">
            <span className="text-panel">{copy.panel.title}</span>
            <span className="text-body text-on-dark-soft">{copy.panel.line}</span>
          </span>
        </Link>

        <div className="mt-17.5 flex flex-col items-start gap-5">
          <TwoToneHeading as="h3" text={solutions.statement} className="max-w-162.5 text-heading-lg text-ink" />
          <ArrowLink href={solutions.link.href}>{solutions.link.label}</ArrowLink>
        </div>
      </div>
    </section>
  );
}
