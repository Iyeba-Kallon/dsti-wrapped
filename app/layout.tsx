import type { Metadata, Viewport } from "next";
import "@fontsource-variable/archivo/wdth.css";
import "@fontsource-variable/inter";
import "./globals.css";
import { launches, mous, projects } from "@/content/wrapped";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "DSTI Wrapped 2026",
  description:
    "A year in review of the Directorate of Science, Technology and Innovation, Sierra Leone. Built by Team Magic. For Sierra Leone.",
  openGraph: {
    title: "DSTI Wrapped 2026",
    description: `${projects} projects. ${launches.length} launches. ${mous.length} new MoUs. Our 2026, played back.`,
    images: ["/dsti-logo.png"],
  },
  icons: { icon: "/dsti-logo.png" },
};

export const viewport: Viewport = {
  themeColor: "#1F2041",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
