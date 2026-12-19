import { previewFrame as p } from "@/content/preview-frame";
import { buildMetadata } from "@/lib/metadata";
import { Container } from "@/components/layout/Container";
import { HeroCentered } from "@/components/sections/HeroCentered";
import { ArrowLink } from "@/components/ui/arrow-link";

export const metadata = buildMetadata(p.metaCentered, { noIndex: true });

export default function SystemCenteredPreview() {
  const h = p.heroCentered;
  return (
    <>
      <HeroCentered {...h} />
      <Container className="pb-section">
        <nav aria-label={p.subpages.label} className="flex flex-wrap gap-6">
          {p.subpages.links.map((link) => (
            <ArrowLink key={link.href} href={link.href}>
              {link.label}
            </ArrowLink>
          ))}
        </nav>
      </Container>
    </>
  );
}
