import type { Metadata } from "next";
import StandardsExplorer from "@/components/StandardsExplorer";
import CommandPalette from "@/components/CommandPalette";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Engineering & Security Standards",
  description:
    "Explore the 48-point security, resilience, performance, SEO/growth, accessibility, and CI/CD blueprint powering Swaraj Ingale's portfolio — with live in-browser posture verification.",
  alternates: {
    canonical: "/standards",
  },
  openGraph: {
    title: "Engineering & Security Standards | Swaraj Ingale",
    description:
      "Interactive 48-point engineering & security checklist with live browser posture verification.",
    url: `${SITE.url}/standards`,
  },
};

export default function StandardsPage() {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <StandardsExplorer />
      <CommandPalette />
    </>
  );
}
