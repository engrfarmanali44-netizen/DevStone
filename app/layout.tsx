import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import FloatingActions from "@/components/FloatingActions";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import SiteChrome from "@/components/SiteChrome";
import { themeInitScript } from "@/lib/theme";
import { getSiteContent } from "@/lib/siteContent";
import "./globals.css";

export const dynamic = "force-dynamic";

// Fonts are bundled with the site (from @fontsource-variable) so builds and the
// dev server never depend on reaching Google Fonts.
const bodyFont = localFont({
  src: "../node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  variable: "--font-body",
  weight: "100 900",
  display: "swap",
});
const headingFont = localFont({
  src: "../node_modules/@fontsource-variable/plus-jakarta-sans/files/plus-jakarta-sans-latin-wght-normal.woff2",
  variable: "--font-heading",
  weight: "200 800",
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const { site } = await getSiteContent();
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  return {
    metadataBase: siteUrl ? new URL(siteUrl) : undefined,
    title: {
      default: `${site.name} | Custom Software, SaaS, AI & App Development`,
      template: `%s | ${site.name}`,
    },
    description: site.seoDescription,
    openGraph: {
      title: site.name,
      description: site.seoDescription,
      siteName: site.name,
      type: "website",
    },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { site, services } = await getSiteContent();
  const navServices = services.map(({ slug, title, icon, summary }) => ({ slug, title, icon, summary }));

  return (
    <html className={`${bodyFont.variable} ${headingFont.variable}`} data-scroll-behavior="smooth" data-theme="dark" lang="en" suppressHydrationWarning>
      <body>
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <SiteChrome
          footer={
            <>
              <Footer services={navServices} site={site} />
              <FloatingActions name={site.name} whatsapp={site.whatsapp} />
            </>
          }
          header={
            <Header announcement={site.announcement} logo={site.logo} name={site.name} services={navServices} />
          }
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
