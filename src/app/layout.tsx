import type { Metadata } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { defaultSeo, site } from "@/content/site";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["300", "500", "700"],
});

const sourceSans = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.die-transformatoren.de"),
  title: {
    default: defaultSeo.title,
    template: `%s · ${site.name}`,
  },
  description: defaultSeo.description,
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="de" className={`${outfit.variable} ${sourceSans.variable} h-full antialiased`}>
      <body className="relative flex min-h-full flex-col">
        <NoiseOverlay />
        <Header />
        <main className="relative z-[2] flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
