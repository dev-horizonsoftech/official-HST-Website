import Link from "next/link";
import { company } from "@/content/company";
import { header, primaryCta, primaryNav } from "@/content/nav";
import { confirmed } from "@/lib/content";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "./Container";
import { HeaderFrame } from "./HeaderFrame";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";
import { Wordmark } from "./Wordmark";

/**
 * Sticky site header. Focus order: skip link (layout), wordmark, Services,
 * About, Careers, Contact, Book a call. Below `lg`: wordmark, Menu.
 */
export function SiteHeader() {
  return (
    <HeaderFrame>
      <Container className="flex h-header items-center justify-between lg:h-header-lg">
        <Link href="/" aria-label={header.homeLabel} className="inline-flex min-h-11 items-center">
          <Wordmark name={company.name} />
        </Link>

        <div className="hidden items-center gap-8 lg:flex">
          <nav aria-label={header.navLabel}>
            <NavLinks items={primaryNav} />
          </nav>
          <ButtonLink href={primaryCta.href} size="sm">
            {primaryCta.label}
          </ButtonLink>
        </div>

        <div className="lg:hidden">
          <MobileMenu
            items={primaryNav}
            cta={primaryCta}
            companyName={company.name}
            email={confirmed(company.email)}
            labels={{ menu: header.menuLabel, close: header.closeLabel, title: header.mobileMenuTitle }}
          />
        </div>
      </Container>
    </HeaderFrame>
  );
}
