import "./globals.css";
import { header } from "@/content/nav";
import { fontVariables } from "@/lib/fonts";
import { rootMetadata } from "@/lib/metadata";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { RevealObserver } from "@/components/motion/RevealObserver";
import { ReviewIndicator } from "@/components/review/ReviewIndicator";

export const metadata = rootMetadata;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <a href="#main" className="skip-link">
          {header.skipLink}
        </a>
        <SiteHeader />
        <main id="main" tabIndex={-1} className="pt-under-header">
          {children}
        </main>
        <SiteFooter />
        <RevealObserver />
        <ReviewIndicator />
      </body>
    </html>
  );
}
