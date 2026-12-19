import { buildMetadata } from "@/lib/metadata";
import { NightHero } from "@/components/home/NightHero";

export const metadata = buildMetadata(
  { title: "Home night hero preview", description: "Hidden preview of the Home night hero.", path: "/system/hero" },
  { noIndex: true },
);

/** The Home night hero and statement on their own, as Home will show them (HS-057). */
export default function SystemHeroPage() {
  return <NightHero />;
}
