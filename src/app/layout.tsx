import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Saira } from "next/font/google";
import type { ReactNode } from "react";
import { PageEffects } from "@/components/effects/PageEffects";
import { StarField } from "@/components/effects/Parallax";
import { bootScript, Splash } from "@/components/effects/Splash";
import { I18nProvider } from "@/components/I18nProvider";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import { ServiceWorker } from "@/components/Pwa";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const saira = Saira({ subsets: ["latin", "vietnamese"], axes: ["wdth"], variable: "--font-saira", display: "swap" });
const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const title = `${profile.brand} | ${profile.name}, Creative Software Developer`;
const description = "Portfolio 3D tương tác của Đăng Khoa, lập trình viên từng học tại FPT Polytechnic Hải Phòng. Khám phá các dự án website, ứng dụng và game.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: title, template: `%s | ${profile.brand}` },
  description,
  applicationName: profile.brand,
  authors: [{ name: profile.name, url: profile.github }],
  creator: profile.name,
  appleWebApp: { capable: true, title: profile.brand, statusBarStyle: "black" },
  openGraph: {
    type: "website",
    siteName: profile.brand,
    title,
    description,
    locale: "vi_VN",
    alternateLocale: "en_US",
    images: [{ url: "/images/og.png", width: 1200, height: 630, alt: "KhoaVerse, portfolio của Đăng Khoa" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/images/og.png"] },
};

export const viewport: Viewport = { themeColor: "#080b16", colorScheme: "dark" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="vi" data-scroll-behavior="smooth" className={`${saira.variable} ${beVietnam.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{"[data-reveal]{opacity:1!important}"}</style>
        </noscript>
        <Splash />
        <I18nProvider>
          <ServiceWorker />
          <PageEffects />
          <StarField />
          <SkipLink />
          <Header />
          <main id="main" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer year={new Date().getFullYear()} />
        </I18nProvider>
      </body>
    </html>
  );
}
