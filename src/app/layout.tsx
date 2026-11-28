import type { Metadata } from "next";
import { Geist, Instrument_Serif } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { MobileDock } from "@/components/mobile-dock";
import { LangProvider } from "@/lib/lang";
import { SmoothScroll } from "@/lib/smooth-scroll";
import { JsonLd, siteJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// serif for the headings
const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Frolov FPV | FPV-dronevideo til virksomheder",
  description:
    "FPV-dronevideo til virksomheder: boligture til ejendomsmæglere, video til hoteller og restauranter og indhold til sociale medier. Få et tilbud.",
  keywords: ["FPV drone", "FPV dronevideo", "dronevideo", "dronefilm København", "boligvideo drone", "house tour video", "one take video", "Frolov FPV"],
  authors: [{ name: "Peter Frolov" }],
  openGraph: { type: "website", locale: "da_DK", siteName: "Frolov FPV" },
  // set GOOGLE_SITE_VERIFICATION in Vercel to verify the site in Google Search Console
  verification: process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : undefined,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="da" className={`${geistSans.variable} ${instrumentSerif.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground pb-[calc(max(14px,env(safe-area-inset-bottom))+76px)] md:pb-0">
        <JsonLd data={siteJsonLd()} />
        <LangProvider>
          <SmoothScroll
            header={
              <>
                <Navbar />
                <MobileDock />
              </>
            }
          >
            {children}
            <Footer />
          </SmoothScroll>
        </LangProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
