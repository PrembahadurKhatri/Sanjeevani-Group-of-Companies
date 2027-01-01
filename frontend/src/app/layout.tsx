import type { Metadata } from "next";
import "./globals.css";
import "./businesses.css";
import "./legal.css";
import "./leaders.css";
import "./careers.css";
import "./gallery.css";
import "./company-profile.css";
import VisitTracker from "@/components/VisitTracker";
import MotionReady from "@/components/MotionReady";
import HeroWarmup from "@/components/HeroWarmup";

import { siteDescription, siteName, siteOrigin } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: { default: "Sanjeevani Group of Companies | One horizon, many ambitions", template: "%s" },
  description: siteDescription,
  applicationName: siteName,
  keywords: [
    "Sanjeevani Group", "Sanjeevani Group of Companies", "Sanjeevani Nepal", "Khuma Parsad Aryal",
    "Sanjeevani Hospital", "medical college Nepal", "hospital Nepal", "schools Nepal",
    "agriculture Nepal", "construction Nepal", "hydropower Nepal", "jobs in Nepal",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName,
    url: "/",
    title: "Sanjeevani Group of Companies | One horizon, many ambitions",
    description: siteDescription,
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Sanjeevani Group hospital building" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjeevani Group of Companies",
    description: siteDescription,
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  icons: {
    icon: "/logo-emblem.png",
    shortcut: "/logo-emblem.png",
    apple: "/logo-emblem.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Tells search engines who runs the site (shown in Google's knowledge panel).
  const organization = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    alternateName: "Sanjeevani Group",
    url: siteOrigin,
    logo: `${siteOrigin}/logo-emblem.png`,
    description: siteDescription,
    founder: { "@type": "Person", name: "C.A. Khuma Parsad Aryal", jobTitle: "Chairman" },
    address: { "@type": "PostalAddress", addressCountry: "NP" },
    email: "info@sanjeevanigroup.com",
  };
  return (
    <html lang="en">
      <body className="font-body">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
        <VisitTracker />
        <MotionReady />
        <HeroWarmup />
        {children}
      </body>
    </html>
  );
}
