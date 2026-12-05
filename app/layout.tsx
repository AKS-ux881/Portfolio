import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/lib/content";

// Used to build absolute URLs for the share image. On Vercel the production domain is picked up
// automatically; set NEXT_PUBLIC_SITE_URL (e.g. https://yourname.dev) once you have a custom domain.
const baseUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: `${site.name} — ${site.role}`,
  description:
    "Portfolio of Abhishek Kumar Singh: embedded systems, IoT, machine learning and full-stack engineering. Hardware that talks to the web.",
  openGraph: {
    title: `${site.name} — ${site.role}`,
    description: "Hardware that talks to the web: firmware, FPGA logic and the interfaces that make the data usable.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0e0f10", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="is-loading">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@400;500;700;800;900&family=JetBrains+Mono:wght@400;500&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
