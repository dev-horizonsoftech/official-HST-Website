import { serializeJsonLd, type JsonLdObject } from "@/lib/seo";

/** Structured data for search engines. Data comes from src/lib/seo.ts builders only. */
export function JsonLd({ data }: { data: JsonLdObject }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
