import { home } from "@/content/home";
import { buildMetadata } from "@/lib/metadata";
import { organizationJsonLd } from "@/lib/seo";
import { NightHero } from "@/components/home/NightHero";
import { NightBody } from "@/components/home/night/NightBody";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata = buildMetadata(home.meta);

export default function HomePage() {
  return (
    <>
      {/* Organization structured data for the site root: confirmed company facts only (HS-019). */}
      <JsonLd data={organizationJsonLd()} />
      {/* HS-057: the night hero and statement. HS-060: blocks A to F below them (direction.md 9.0). */}
      <NightHero />
      <NightBody />
    </>
  );
}
