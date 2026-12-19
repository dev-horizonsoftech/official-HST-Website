import { about } from "@/content/about";
import { clientWall } from "@/content/clients";
import { engagementModels } from "@/content/engagementModels";
import { hireTalentClose } from "@/content/hireTalent";
import { clientWallEntries, industryEntries } from "@/lib/clients";
import { isShown, resolveText, shown } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { organizationJsonLd } from "@/lib/seo";
import { AboutFacts } from "@/components/about/AboutFacts";
import { Cells, ClientWall, CloseBand, NightBlocks, PageHero, RowList, type RowItem } from "@/components/home/night";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata(about.meta);

/**
 * /about, v3 (HS-090; docs/design/v3/pages.md section 2): night hero, the staffing story as the
 * statement over the two audiences, what we do (the engagement models), the confirmed company
 * facts and the close band. Every unconfirmed item goes through the strict gate (the night
 * blocks cannot tag). Values and leadership bios stay out until the sponsor supplies them.
 */
export default function AboutPage() {
  const { intro, audiences, whatWeDo } = about;
  const rows: RowItem[] = shown(engagementModels).map((model) => ({
    title: model.name,
    kind: whatWeDo.kind,
    description: model.oneLine,
    href: `${whatWeDo.href}#${model.slug}`,
  }));
  if (isShown(whatWeDo.project)) {
    const { title, kind, description, href } = whatWeDo.project;
    rows.push({ title, kind, description, href });
  }

  return (
    <NightBlocks>
      {/* Organization JSON-LD: confirmed company facts only (strict in every mode). */}
      <JsonLd data={organizationJsonLd()} />
      <PageHero id="about-hero-title" label={about.hero.label} title={about.h1} lead={resolveText(about.lead)} />
      <Cells
        statement={{ id: intro.id, text: resolveText(intro.statement), line: resolveText(intro.line) }}
        cells={audiences}
      />
      <RowList head={{ id: whatWeDo.id, label: whatWeDo.label, title: whatWeDo.title }} rows={rows} />
      {/* Sponsor 2026-12-19: clients and industries, each absent in production until confirmed (src/content/clients.ts). */}
      <ClientWall
        size="full"
        head={{ id: clientWall.about.id, label: clientWall.about.label, title: clientWall.about.heading, blurb: clientWall.about.blurb }}
        entries={clientWallEntries()}
        listLabel={clientWall.listLabel}
        unconfirmedLabel={clientWall.unconfirmedLabel}
        pause={clientWall.pause}
      />
      <Cells
        tone="day"
        columns={4}
        head={{ id: clientWall.industries.id, label: clientWall.industries.label, title: clientWall.industries.heading }}
        cells={industryEntries().map((industry) => ({
          title: industry.name,
          label: industry.unconfirmed ? clientWall.unconfirmedLabel : undefined,
        }))}
      />
      <AboutFacts />
      <CloseBand
        head={{
          id: hireTalentClose.id,
          label: about.closeLabel,
          title: hireTalentClose.heading,
          blurb: resolveText(hireTalentClose.body),
        }}
        doors={[hireTalentClose.cta]}
      />
    </NightBlocks>
  );
}
