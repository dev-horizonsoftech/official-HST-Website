import Link from "next/link";
import { company } from "@/content/company";
import { footerExtras } from "@/content/footerExtras";
import { footer, header } from "@/content/nav";
import type { Link as NavLink } from "@/content/types";
import { confirmed } from "@/lib/content";
import { getCurrentYear } from "@/lib/date";
import { cn } from "@/lib/utils";
import { NightGrain, NightHairlines } from "./NightLayers";
import { LogoMark } from "./Wordmark";

/** Mono label (body-spec.md G): Geist Mono 13/16.9, uppercase, tracking 0.26px, white at 50%. */
const LABEL = "font-label text-[0.8125rem]/[1.3] tracking-[0.02em] text-on-night/50 uppercase";
/** Footer link: 15/25.5, weight 300, on a 33.5px row. Right padding holds the label's 22px hover shift. */
const LINK = "group/foot relative inline-flex items-center overflow-hidden pr-[22px] text-[0.9375rem]/[1.7] font-light text-on-night";
/** Link hover (motion-audit.md section 5): quick, settled by about 330ms; reduced motion: opacity only, instant. */
const HOVER = "transition-[opacity,translate] duration-[330ms] ease-snap motion-reduce:transition-none";

/**
 * Footer link content (HS-073): on hover and keyboard focus a 16px arrow slides in from 40px
 * to the left, clipped by the link until it reaches the link's left edge; the label moves 22px
 * right and goes from 85% to 100% white. Transform and opacity only; the hit area never moves.
 */
function LinkContent({ label }: { label: string }) {
  return (
    <>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        className={cn(
          HOVER,
          "absolute top-1/2 left-0 -mt-2 size-4 -translate-x-10 group-hover/foot:translate-x-0 group-focus-visible/foot:translate-x-0 motion-reduce:hidden",
        )}
      >
        <path d="M2 8h12M9 3l5 5-5 5" />
      </svg>
      <span
        className={cn(
          HOVER,
          "opacity-85 group-hover/foot:opacity-100 group-focus-visible/foot:opacity-100 motion-safe:group-hover/foot:translate-x-[22px] motion-safe:group-focus-visible/foot:translate-x-[22px]",
        )}
      >
        {label}
      </span>
    </>
  );
}

/**
 * Site footer, night, every page (HS-059; direction.md 9.0 G; body-spec.md G, measured at
 * 1440): the large First light mark in the mono variant, three link columns under mono
 * labels at the 400/760/1120 columns, confirmed contact and social links only, the mono
 * EEO line, then the whole word "horizon" fitted to the width with the copyright line under it.
 * Grain and the 25/50/75% hairlines as in the hero. The nav keeps `id="site-nav"` (the
 * no-JS target of the default header's menu). Facts use the strict gate: an unconfirmed
 * address, phone, email or founding year never renders here, in any mode.
 */
export async function SiteFooter() {
  const year = await getCurrentYear();
  const email = confirmed(company.email);
  const phone = confirmed(company.phone);
  const legalName = confirmed(company.legalName) ?? company.name;
  const eeoLine = confirmed(footer.eeo.line);
  const contact: NavLink[] = [
    ...(phone ? [{ label: phone.display, href: phone.href }] : []),
    ...(email ? [{ label: email, href: `mailto:${email}` }] : []),
    ...company.social,
  ];

  return (
    <footer
      data-site-footer=""
      data-theme="night"
      className="relative isolate overflow-clip bg-night text-on-night [--ring-halo:var(--color-night)] [--ring:var(--color-on-night)]"
    >
      <NightGrain />
      <NightHairlines />

      <div className="relative px-5 pt-16 md:px-6 md:pt-20 lg:grid lg:grid-cols-4 lg:px-0 lg:pt-0">
        {/* Mark: 120 x 152 at x 120, top 50 (the 96-unit mark spans units 8 to 88). */}
        <Link href="/" aria-label={header.homeLabel} className="inline-flex self-start lg:mt-[37px] lg:ml-[107px]">
          <LogoMark className="size-24 text-on-night lg:size-[152px]" />
        </Link>

        <nav id="site-nav" aria-label={footer.navLabel} className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6 lg:col-span-3 lg:mt-0 lg:gap-0">
          {footer.columns.map((column, index) => (
            <div key={column.id} className="lg:pt-[43px] lg:pl-10">
              <p id={column.id} className={LABEL}>
                {column.heading}
              </p>
              <ul aria-labelledby={column.id} className="mt-3 lg:mt-[19px]">
                {column.links.map((link) => (
                  <li key={link.href} className="flex min-h-[33.5px] items-center">
                    <Link href={link.href} className={LINK}>
                      <LinkContent label={link.label} />
                    </Link>
                  </li>
                ))}
                {index === footer.columns.length - 1
                  ? contact.map((link) => (
                      <li key={link.href} className="flex min-h-[33.5px] items-center">
                        <a href={link.href} className={LINK}>
                          <LinkContent label={link.label} />
                        </a>
                      </li>
                    ))
                  : null}
              </ul>
            </div>
          ))}
        </nav>
      </div>

      {eeoLine ? (
        <div className="relative mt-16 px-5 text-center md:px-6 lg:mt-20">
          <p className="mx-auto mt-2 max-w-120 text-[0.8125rem]/[1.5] text-on-night/50">
            {eeoLine}{" "}
            <Link href={footer.eeo.link.href} className="text-on-night/85 underline underline-offset-[0.22em]">
              {footer.eeo.link.label}
            </Link>
          </p>
        </div>
      ) : null}

      {/* HS-082 (direction.md 7b): the whole word, fitted to the width minus 40 each side and
          never cropped. The viewBox is the ink box of "horizon" in Manrope 600 at 280 units
          (measured: ink 19.4 to 989.0 across, 204.4 above to 4.2 below the baseline), plus 1 unit.
          Then the copyright line, centred, 24 below the word and 24 above the page bottom. */}
      <div className="relative mt-6 px-10 pb-6 lg:mt-8">
        <svg aria-hidden="true" focusable="false" viewBox="18.4 -205.4 971.6 210.6" className="block w-full">
          <text x="0" y="0" className="fill-on-night text-[280px] font-semibold">
            {footerExtras.wordmark}
          </text>
        </svg>
        <p className="mt-6 text-center font-label text-[0.8125rem]/[1.3] text-on-night-2">
          {footer.copyrightSymbol} {year} {legalName}
        </p>
      </div>
    </footer>
  );
}
