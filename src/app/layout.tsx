import type { Metadata } from "next";
import { Poppins, Sintony } from "next/font/google";
import { SITE_DESCRIPTION, SITE_NAME, SITE_TAGLINE, SITE_URL } from "@/data/site";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  display: "swap",
});

const sintony = Sintony({
  variable: "--font-sintony",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const fullTitle = `${SITE_NAME} · ${SITE_TAGLINE}`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: fullTitle,
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: fullTitle,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/assets/hero-group-3375-muted.jpg",
        width: 1200,
        height: 1230,
        alt: "Sunset Studio founders Kilan van Loo and Cheremy Pongajow",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: fullTitle,
    description: SITE_DESCRIPTION,
    images: ["/assets/hero-group-3375-muted.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${poppins.variable} ${sintony.variable}`}>
      <body suppressHydrationWarning className="antialiased selection:bg-coral selection:text-white">
        {children}
      </body>
    </html>
  );
}
