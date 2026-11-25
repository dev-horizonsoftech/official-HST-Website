import Link from "next/link";
import { company, formatAddress } from "@/content/company";
import { footer } from "@/content/nav";
import { services } from "@/content/services";
import type { Link as LinkItem } from "@/content/types";
import { confirmed } from "@/lib/content";
import { getCurrentYear } from "@/lib/date";
import { ArrowLink } from "@/components/ui/arrow-link";
import { HorizonField, HorizonRule } from "@/components/sections/Horizon";
import { Container } from "./Container";
import { Grid } from "./Grid";
import { Wordmark } from "./Wordmark";

/** Site footer on ink. The horizon returns, with the marker near the edge (96). */
export async function SiteFooter() {
  const year = await getCurrentYear();
  const email = confirmed(company.email);
  const address = confirmed(company.headquarters);
  const legalName = confirmed(company.legalName) ?? company.name;

  return (
    <footer className="surface-ink">
      <HorizonRule />
      <div className="pt-20 pb-10 lg:pt-24">
        <HorizonField variant="compact" marker={96} surface="ink" className="mb-16" />
        <Container>
          <Grid className="gap-y-12">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <Link href="/" className="inline-flex min-h-11 items-center" aria-label={`${company.name} home`}>
                <Wordmark name={company.name} />
              </Link>
              <p className="mt-5 max-w-measure text-lead text-soft">{footer.positioning}</p>
              {email ? (
                <div className="mt-8">
                  <ArrowLink href={`mailto:${email}`}>{email}</ArrowLink>
                </div>
              ) : null}
            </div>

            {/* Spec spans (5 + start 7 span 3 + 2 + 2) overflow 12 columns; Services starts at column 6. */}
            <nav
              aria-label={footer.navLabel}
              className="col-span-4 grid grid-cols-4 gap-x-4 gap-y-12 md:col-span-8 md:grid-cols-8 md:gap-x-6 lg:col-span-7 lg:col-start-6 lg:grid-cols-7 lg:gap-x-8"
            >
              <FooterColumn
                id="footer-services"
                heading={footer.servicesHeading}
                links={services.map((service) => ({ label: service.title, href: `/services/${service.slug}` }))}
                className="col-span-4 md:col-span-4 lg:col-span-3"
              />
              <FooterColumn
                id="footer-company"
                heading={footer.companyHeading}
                links={footer.company}
                className="col-span-2 md:col-span-2 lg:col-span-2"
              />
              <FooterColumn
                id="footer-legal"
                heading={footer.legalHeading}
                links={footer.legal}
                className="col-span-2 md:col-span-2 lg:col-span-2"
              />
            </nav>
          </Grid>

          <div className="mt-16 flex flex-col gap-2 border-t border-border pt-6 font-mono text-meta text-soft md:flex-row md:justify-between">
            <p>
              &copy; {year} {legalName}
            </p>
            {address ? <p>{formatAddress(address)}</p> : null}
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterColumn({
  id,
  heading,
  links,
  className,
}: {
  id: string;
  heading: string;
  links: readonly LinkItem[];
  className?: string;
}) {
  return (
    <div className={className}>
      <p id={id} className="eyebrow">
        {heading}
      </p>
      <ul aria-labelledby={id} className="mt-5 flex flex-col gap-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex min-h-8 items-center text-small text-soft decoration-signal underline-offset-[0.22em] transition-colors duration-(--dur-instant) ease-out hover:text-foreground hover:underline"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
