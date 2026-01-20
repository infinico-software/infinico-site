import "./globals.css";
import { Manrope } from "next/font/google";
import { Metadata, Viewport } from "next";
import { COMPANY } from "@/config/runtime";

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
    default: `${COMPANY.name} — Software engineered for speed`,
    template: `%s | ${COMPANY.name}`,
  },
  description:
    "We build products and platforms that feel instant—because performance is a feature.",
  metadataBase: new URL(`https://${COMPANY.domain}`),
  keywords: [
    "software development",
    "web development",
    "performance",
    "Next.js",
    "TypeScript",
    "Uruguay",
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
    title: `${COMPANY.name} — Software engineered for speed`,
    description:
      "We build products and platforms that feel instant—because performance is a feature.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${COMPANY.name} — Software engineered for speed`,
    description:
      "We build products and platforms that feel instant—because performance is a feature.",
  },
  icons: {
    icon: "/favicon.ico",
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="min-h-screen bg-black text-white antialiased">
        {children}
      </body>
    </html>
  );
}
