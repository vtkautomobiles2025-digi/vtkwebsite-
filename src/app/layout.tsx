import type { Metadata } from "next";
import "@fontsource-variable/archivo";
import "@fontsource-variable/inter";
import "./globals.css";
import { SITE } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import OrganizationSchema from "@/components/schema/OrganizationSchema";


export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `VTK Citroën | Authorised Citroën Dealer in Chennai — VTK Automobiles`,
    template: `%s | ${SITE.name} Chennai`,
  },
  description: SITE.description,
  keywords: [
    "Citroen Chennai",
    "Citroen showroom Chennai",
    "Citroen dealer Chennai",
    "VTK Citroen",
    "Citroen Nungambakkam",
    "Citroen Tambaram",
    "Citroen service centre Chennai",
    "Citroen C3 X price Chennai",
    "Citroen Basalt X Chennai",
    "Citroen Aircross X Chennai",
    "VTK Automobiles",
    "VTK Citroen Nungambakkam",
    "VTK Citroen Chitlapakkam",
    "VTK Citroen Kattupakkam",
    "La Maison Citroen Chennai",
  ],
  authors: [{ name: SITE.legalName }],
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: SITE.url,
    siteName: SITE.name,
    title: `${SITE.name} — Authorised Citroën Dealer in Chennai`,
    description: SITE.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} — Authorised Citroën Dealer in Chennai`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN">
      <body>
        <OrganizationSchema />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <WhatsAppFab />
      </body>
    </html>
  );
}
