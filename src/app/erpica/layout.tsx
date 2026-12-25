import type { Metadata } from "next";
import { assetPath } from "@/lib/basePath";

const siteUrl =
  process.env.NEXT_PUBLIC_BASE_PATH === "/portfolio"
    ? "https://kuldeeprajput08.github.io/portfolio/erpica/"
    : "https://kuldeep-rajput.netlify.app/erpica/";

export const metadata: Metadata = {
  title: "Erpica HRMS Case Study — Kuldeep Rajput",
  description:
    "Architecture, 24 database schema specifications, scope-based policy engine, attendance, leave and daily status workflows for Erpica HRMS at Temflo Systems.",
  openGraph: {
    type: "article",
    url: siteUrl,
    title: "Erpica HRMS Case Study — Kuldeep Rajput",
    description:
      "Configurable HRMS platform within a broader enterprise ERP initiative at Temflo Systems Private Limited.",
    images: [
      {
        url: assetPath("/og-image.png"),
        width: 1200,
        height: 630,
        alt: "Erpica HRMS Case Study — Kuldeep Rajput",
      },
    ],
  },
};

export default function ErpicaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
