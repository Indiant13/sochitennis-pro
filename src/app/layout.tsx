import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { isDraft, site } from "@/config/site";
import { Analytics } from "@/components/analytics";
import { Footer, Header, MobileBar } from "@/components/chrome";
import "./globals.css";

const onest = localFont({
  src: [{ path: "../fonts/onest-cyrillic-wght-normal.woff2" }],
  weight: "100 900", variable: "--font-onest-cyr", display: "swap",
  declarations: [{ prop: "unicode-range", value: "U+0301,U+0400-045F,U+0490-0491,U+04B0-04B1,U+2116" }],
});
const latin = localFont({ src: "../fonts/onest-latin-wght-normal.woff2", weight: "100 900", variable: "--font-onest-lat", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  robots: isDraft ? { index: false, follow: false } : { index: true, follow: true },
  formatDetection: { telephone: false },
  ...(process.env.NEXT_PUBLIC_YANDEX_VERIFICATION && { verification: { yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION } }),
};
export const viewport: Viewport = { themeColor: "#8f340a", viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${onest.variable} ${latin.variable}`} data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-5 focus:py-3">К содержанию</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <MobileBar />
        <Analytics />
        {isDraft && <p className="pointer-events-none fixed top-[76px] right-4 z-30 rounded-full bg-ball px-3 py-0.5 text-xs font-medium text-shade">Черновик</p>}
      </body>
    </html>
  );
}
