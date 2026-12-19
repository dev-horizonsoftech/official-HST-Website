import Link from "next/link";
import { company } from "@/content/company";
import { header, nightHeaderNav, nightMenu, primaryCta, primaryNav } from "@/content/nav";
import { confirmed } from "@/lib/content";
import { HeaderSwitch } from "./HeaderSwitch";
import { MobileMenu, type HeaderDoors } from "./MobileMenu";
import { NightHeader } from "./NightHeader";
import { NavLinks } from "./NavLinks";
import { Wordmark } from "./Wordmark";

/** Header doors from nav content. */
const doors: HeaderDoors = { primary: primaryCta };

/**
 * Two-pill header (kora-replica.md section 3, research section 4).
 * Left: white pill, fixed at 30,30, 60 tall, radius 30, padding 0/17, gap 20:
 * wordmark and links. It never changes on scroll. Right: dark pill "Request talent",
 * absolutely positioned at top 30, right 30, so it scrolls away with the page.
 * Below lg: one full-width white pill with the wordmark and a round menu button that
 * expands the pill into the menu. Focus order: skip link, wordmark, links, CTA.
 * Without JS the menu button is replaced by a link to the footer nav (#site-nav).
 */
export function SiteHeader() {
  const menuLabels = { menu: header.menuLabel, close: header.closeLabel, title: header.mobileMenuTitle };
  // Home takes the night header (HS-057); every other page keeps the header below unchanged.
  const night = (
    <NightHeader
      name={company.name}
      homeLabel={header.homeLabel}
      menu={nightMenu}
      nav={nightHeaderNav}
      email={confirmed(company.email)}
      labels={menuLabels}
    />
  );

  return (
    <HeaderSwitch night={night}>
    <header>
      <div className="fixed inset-x-5 top-5 z-50 flex h-15 items-center justify-between gap-5 rounded-lg bg-white pr-3 pl-4.25 text-ink lg:inset-x-auto lg:top-7.5 lg:left-7.5 lg:justify-start lg:pr-4.25">
        <Link href="/" aria-label={header.homeLabel} className="inline-flex min-h-11 shrink-0 items-center rounded-full">
          <Wordmark name={company.name} />
        </Link>

        <nav aria-label={header.navLabel} className="hidden lg:block">
          <NavLinks items={primaryNav} />
        </nav>

        <div className="lg:hidden noscript:hidden">
          <MobileMenu
            items={primaryNav}
            doors={doors}
            email={confirmed(company.email)}
            labels={{ menu: header.menuLabel, close: header.closeLabel, title: header.mobileMenuTitle }}
          />
        </div>
        <noscript>
          <a href="#site-nav" className="inline-flex h-10 items-center rounded-full px-3 text-ui text-ink lg:hidden">
            {header.menuLabel}
          </a>
        </noscript>
      </div>

      <Link
        href={doors.primary.href}
        className="group/cta absolute top-7.5 right-7.5 z-40 hidden h-15 items-center gap-4 overflow-clip rounded-xl bg-ink py-3.75 pr-3.75 pl-5 text-ui text-cream lg:inline-flex"
      >
        <span className="relative z-10">{doors.primary.label}</span>
        <span
          aria-hidden="true"
          className="relative size-2.5 rounded-full bg-green transition-transform duration-(--dur-reveal) ease-snap motion-safe:group-hover/cta:scale-[40]"
        />
      </Link>
    </header>
    </HeaderSwitch>
  );
}
