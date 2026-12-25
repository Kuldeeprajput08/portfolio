import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/space-grotesk";
import { assetPath } from "@/lib/basePath";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_BASE_PATH === "/portfolio"
    ? "https://kuldeeprajput08.github.io/portfolio/"
    : "https://kuldeep-rajput.netlify.app/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Kuldeep Rajput — Full-Stack Developer",
  description:
    "Full-Stack Developer and Software Engineer building web applications, backend systems and interconnected software experiences.",
  icons: {
    icon: [{ url: assetPath("/favicon.png"), type: "image/png", sizes: "64x64" }],
    apple: [{ url: assetPath("/apple-touch-icon.png"), sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Kuldeep Rajput — Full-Stack Developer",
    description:
      "Software Developer at Temflo Systems building Erpica ERP, Planora, and JobSurge. Full-stack MERN, REST APIs, and AI integrations.",
    images: [
      {
        url: assetPath("/og-image.png"),
        width: 1200,
        height: 630,
        alt: "Kuldeep Rajput — Full-Stack Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kuldeep Rajput — Full-Stack Developer",
    description:
      "Software Developer at Temflo Systems building Erpica ERP, Planora, and JobSurge.",
    images: [assetPath("/og-image.png")],
  },
};

export const viewport: Viewport = { themeColor: "#101522" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
