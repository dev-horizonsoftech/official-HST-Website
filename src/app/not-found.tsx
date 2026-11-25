import type { Metadata } from "next";
import { notFound } from "@/content/system";
import { resolveText } from "@/lib/content";
import { Container } from "@/components/layout/Container";
import { Grid } from "@/components/layout/Grid";
import { Section } from "@/components/layout/Section";
import { ArrowLink } from "@/components/ui/arrow-link";
import { Eyebrow, HorizonField } from "@/components/sections";

export const metadata: Metadata = {
  title: notFound.title,
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <Section labelledBy="not-found-title" className="min-h-[70dvh]" bleed>
      <Container>
        <Grid>
          <div className="col-span-4 md:col-span-6 lg:col-span-7">
            <Eyebrow>{notFound.eyebrow}</Eyebrow>
            <h1 id="not-found-title" className="mt-6 max-w-[18ch] text-h1">
              {notFound.title}
            </h1>
            <p className="mt-5 max-w-measure text-lead text-soft">{resolveText(notFound.lead)}</p>
            <ul className="mt-10 flex flex-col gap-4">
              {notFound.links.map((link) => (
                <li key={link.href}>
                  <ArrowLink href={link.href}>{link.label}</ArrowLink>
                </li>
              ))}
            </ul>
          </div>
        </Grid>
      </Container>
      {/* The horizon with no point on it. */}
      <HorizonField variant="compact" marker={null} className="mt-16" />
    </Section>
  );
}
