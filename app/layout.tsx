import type { Metadata, Viewport } from "next";
import "./globals.css";
import { business } from "@/data/business";

export const metadata: Metadata = {
  metadataBase: new URL(business.seo.websiteUrl),
  title: business.seo.title,
  description: business.seo.description,
  applicationName: business.name,
  keywords: [
    business.category,
    "AC repair",
    "fridge repair",
    "local technician",
    "same-day service",
    business.city,
  ],
  openGraph: {
    type: "website",
    locale: "en_PK",
    url: business.seo.websiteUrl,
    siteName: business.name,
    title: business.seo.openGraphTitle,
    description: business.seo.openGraphDescription,
    images: [
      {
        url: business.seo.openGraphImage,
        width: 1200,
        height: 630,
        alt: `${business.name} service website preview`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: business.seo.openGraphTitle,
    description: business.seo.openGraphDescription,
    images: [business.seo.openGraphImage],
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: business.accentColor,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
