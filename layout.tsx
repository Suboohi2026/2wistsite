import type { Metadata, Viewport } from "next";
import { Afacad_Flux, Ms_Madi } from "next/font/google";
import "./globals.css";
import { site } from "@/content/site";
import Loader from "@/components/Loader";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const body = Afacad_Flux({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

// Fallback script for Respondent (activates only if Respondent files absent)
const script = Ms_Madi({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://2wist.om"),
  title: {
    default: `${site.name} — ${site.descriptor} · ${site.city}`,
    template: `%s · ${site.name}`,
  },
  description: `${site.tagline}. Specialty coffee, cake in a can and quiet moments in ${site.city}. ${site.subline}`,
  keywords: ["TW2IST", "cafe Salalah", "specialty coffee Oman", "cake in a can", "matcha Salalah"],
  openGraph: {
    title: `${site.name} — ${site.descriptor}`,
    description: site.tagline,
    locale: "en_OM",
    type: "website",
    images: [{ url: "/images/storefront.jpg", width: 864, height: 1536 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFDF9",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${script.variable}`}>
      <body className="font-sans bg-cream text-ink min-h-screen flex flex-col">
        <Loader />
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
