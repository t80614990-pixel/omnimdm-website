import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { siteUrl } from "@/lib/site-url";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: {
    default: "OmniMDM | Android Enterprise Device Management",
    template: "%s | OmniMDM",
  },
  description:
    "Discover OmniMDM, an Android Enterprise mobile device management platform in development.",
  applicationName: "OmniMDM",
  openGraph: {
    type: "website",
    siteName: "OmniMDM",
    url: "/",
    title: "OmniMDM | Android Enterprise Device Management",
    description:
      "Manage, secure, and monitor Android devices through one centralized management platform.",
  },
  twitter: {
    card: "summary",
    title: "OmniMDM | Android Enterprise Device Management",
    description:
      "Manage, secure, and monitor Android devices through one centralized management platform.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
