import type { Metadata } from "next";
import { Inter, Playfair_Display, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/lib/data/seed";
import { getSiteUrl } from "@/lib/env";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { PageViewTracker } from "@/components/PageViewTracker";

const inter = Inter({
  variable: "--font-rri-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-rri-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  variable: "--font-rri-serif",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "64x64" },
    ],
    apple: "/apple-icon.png",
  },
  title: {
    default: `${BRAND.name} — ${BRAND.positioning}`,
    template: `%s | ${BRAND.name}`,
  },
  description:
    "Independent strategic research & organizational intelligence. Authoritative PDF monographs on organizational design, AI-native operating models, leadership, and corporate transformation.",
  keywords: [
    "Future of Organizations",
    "Organizational Design Research",
    "Future of Management",
    "Agentic Organization",
    "AI-Native Enterprise",
    "Strategic Foresight Reports",
    "Organizational Transformation",
    "Corporate Operating Models",
  ],
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} — ${BRAND.positioning}`,
    description: BRAND.tagline,
    url: getSiteUrl(),
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — ${BRAND.positioning}`,
    description: BRAND.tagline,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfairDisplay.variable} ${sourceSerif.variable}`}
    >
      <body className="min-h-dvh flex flex-col bg-white text-[#30343B] antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {children}
        </main>
        <SiteFooter />
        <PageViewTracker />
      </body>
    </html>
  );
}
