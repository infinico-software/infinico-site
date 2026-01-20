import "./globals.css";
import { Manrope } from "next/font/google";
import { Metadata, Viewport } from "next";
import { COMPANY } from "@/config/runtime";
import { OrganizationJsonLd, WebSiteJsonLd } from "@/components/JsonLd";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  display: "swap",
  preload: true,
});

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: {
    default: `${COMPANY.name} | Software engineered for speed`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "We build products and platforms that feel instant. Because performance is a feature.",
  metadataBase: new URL(`https://${COMPANY.domain}`),
  keywords: [
    "software development",
    "web development",
    "performance",
    "Next.js",
    "TypeScript",
    "Uruguay",
    "fast software",
    "product engineering",
  ],
  authors: [{ name: COMPANY.name }],
  creator: COMPANY.name,
  publisher: COMPANY.name,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: "es_UY",
    url: `https://${COMPANY.domain}`,
    siteName: COMPANY.name,
    title: `${COMPANY.name} | Software engineered for speed`,
    description:
      "We build products and platforms that feel instant. Because performance is a feature.",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: `${COMPANY.name} - Software engineered for speed`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} | Software engineered for speed`,
    description:
      "We build products and platforms that feel instant. Because performance is a feature.",
    images: ["/api/og"],
  },
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
      { url: "/logo-icon.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.png",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <head>
        <OrganizationJsonLd />
        <WebSiteJsonLd />
      </head>
      <body className="min-h-screen bg-black text-white antialiased">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
