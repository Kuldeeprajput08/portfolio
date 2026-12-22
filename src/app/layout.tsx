import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kuldeep Rajput — Editorial Futurism",
  description:
    "Full-Stack Developer and Software Engineer building web applications, backend systems and interconnected software experiences.",
};

export const viewport: Viewport = { themeColor: "#101522" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
