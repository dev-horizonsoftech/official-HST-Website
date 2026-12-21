import { about } from "@/content/about";
import { clientWall } from "@/content/clients";
import { company } from "@/content/company";
import { hireTalentClose } from "@/content/hireTalent";
import { home } from "@/content/home";
import { clientWallEntries, industryEntries } from "@/lib/clients";
import { resolveText, revealFact } from "@/lib/content";
import { buildMetadata } from "@/lib/metadata";
import { organizationJsonLd } from "@/lib/seo";
import { AboutFacts } from "@/components/about/AboutFacts";
import { AboutLightHero, AboutMission, AboutWays, AboutWorkWithUs } from "@/components/about/AboutSections";
import { homeFaqTabs } from "@/components/home/HomeFaq";
import { Cells, ClientWall, CloseBand, FaqSplit, NightBlocks } from "@/components/home/night";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata(about.meta);

/**
 * /about in the reference About page's design (sponsor 2026-12-19; spec.md in
 * .gstack/browse-reports/2026-12-19-armory-about): the light hero with the photo strip, the
 * intro over four dial cells, the mission grid, "work with us", then our client wall in place
 * of the reference's testimonials (sample marks, demo only), the industries, the confirmed
 * facts, the FAQ and the close band. The reference's articles block is skipped (we have none).
 */
export default function AboutPage() {
  const { faq } = home;

  return (
    <NightBlocks>
      {/* Organization JSON-LD: confirmed company facts only (strict in every mode). */}
      <JsonLd data={organizationJsonLd()} />
      <AboutLightHero />
      <AboutWays />
      <AboutMission />
      <AboutWorkWithUs />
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
      <FaqSplit
        head={{ id: "about-faq-title", label: faq.label, title: faq.heading }}
        tabs={homeFaqTabs()}
        prompt={`${faq.blurb} ${faq.contact.prompt}`}
        cta={faq.contact.link}
        email={revealFact(company.email)}
      />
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
