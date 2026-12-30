import type { Metadata, Viewport } from "next";
import { Roboto } from "next/font/google";

import { BackToTop } from "@/components/layout/back-to-top";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { siteConfig } from "@/config/site";
import { I18nProvider } from "@/i18n/client";
import { localeTags, locales } from "@/i18n/config";
import { uiMessages } from "@/i18n/messages";
import { getLocale, getTranslator } from "@/i18n/server";

import "../globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getTranslator()]);
  const name = siteConfig.name;
  return {
    metadataBase: new URL(siteConfig.url),
    title: { default: `${name}: ${t(siteConfig.tagline)}`, template: `%s · ${name}` },
    description: t(siteConfig.description),
    openGraph: { type: "website", siteName: siteConfig.legalName, locale: localeTags[locale].replace("-", "_"), images: [{ url: "/images/hero-tanker.jpg" }] },
  };
}

export const viewport: Viewport = {
  themeColor: "#003767",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const [locale, t] = await Promise.all([getLocale(), getTranslator()]);
  return (
    <html lang={locale} data-scroll-behavior="smooth" className={`${roboto.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <I18nProvider locale={locale} messages={uiMessages[locale]}>
          <a
            href="#main"
            className="sr-only z-50 rounded-md bg-navy px-4 py-2 text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
          >
            {t("Skip to content")}
          </a>
          <SiteHeader />
          <main id="main" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <BackToTop />
        </I18nProvider>
      </body>
    </html>
  );
}
