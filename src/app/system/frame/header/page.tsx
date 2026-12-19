import { previewFrame as p } from "@/content/preview-frame";
import { buildMetadata } from "@/lib/metadata";
import { Grid } from "@/components/layout/Grid";
import { Section } from "@/components/layout/Section";
import { Reveal } from "@/components/motion/Reveal";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { StickyAsk } from "@/components/sections/StickyAsk";
import { ArrowLink } from "@/components/ui/arrow-link";

export const metadata = buildMetadata(p.metaHeader, { noIndex: true });

export default function SystemHeaderPreview() {
  const h = p.pageHeader;
  return (
    <>
      <PageHeader eyebrow={h.eyebrow} title={h.title} lead={h.lead} meta={h.meta} cta={h.cta} back={h.back} marker={30} />

      <Section>
        <Grid>
          <div className="col-span-4 flex flex-col gap-6 md:col-span-8 lg:col-span-7">
            {[...p.revealBlocks, ...p.revealBlocks, ...p.revealBlocks].map((block, index) => (
              <Reveal key={index}>
                <p className="text-lead text-soft">{block}</p>
              </Reveal>
            ))}
          </div>
          <div className="col-span-4 lg:col-span-4 lg:col-start-9">
            <StickyAsk
              variant="aside"
              eyebrow={p.ask.eyebrow}
              prompt={p.ask.prompt}
              terms={p.ask.terms}
              action={p.ask.action}
              reassurance={p.ask.reassurance}
            />
          </div>
        </Grid>
        <nav aria-label={p.subpages.label} className="mt-16 flex flex-wrap gap-6">
          {p.subpages.links.map((link) => (
            <ArrowLink key={link.href} href={link.href}>
              {link.label}
            </ArrowLink>
          ))}
        </nav>
      </Section>

      <CtaBand id={p.cta.id} title={p.cta.title} body={p.cta.body} cta={p.cta.cta} secondary={p.cta.secondary} variant="doors" />

      <StickyAsk variant="bar" prompt={p.ask.barPrompt} action={p.ask.barAction} />
    </>
  );
}
