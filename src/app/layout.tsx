import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/lang";
import { site } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { CartProvider } from "@/lib/cart";
const geist = Geist({ subsets: ["latin"] });

const description = "Zie de 10 bestsellers op volgorde en bestel ze in één stap.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.brand}: top 10 bestsellers`, template: `%s | ${site.brand}` },
  description,
  openGraph: { title: `${site.brand}: top 10 bestsellers`, description, images: ["/og.png"], type: "website" },
  twitter: { card: "summary_large_image" },
  other: { google: "notranslate" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="nl" translate="no">
      <body className={`${geist.className} flex min-h-dvh flex-col bg-[#000000] text-white`} suppressHydrationWarning>
        <LangProvider>
          <CartProvider>
            <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-black">
              Naar de inhoud
            </a>
            <Header />
            <main id="main" className="flex flex-1 flex-col">{children}</main>
            <Footer />
          </CartProvider>
        </LangProvider>
      </body>
    </html>
  );
}