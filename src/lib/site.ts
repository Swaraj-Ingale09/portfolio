/**
 * Single source of truth for canonical URL, identity, and SEO metadata.
 * Override `NEXT_PUBLIC_SITE_URL` in your hosting provider when connecting
 * your final custom domain (e.g. https://swarajingale.dev).
 */
const DEFAULT_SITE_URL = "https://swaraj.dev";

function normalizeSiteUrl(raw: string | undefined): string {
  const candidate = raw?.trim();
  if (!candidate) return DEFAULT_SITE_URL;
  const withProtocol = /^https?:\/\//i.test(candidate) ? candidate : `https://${candidate}`;
  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return DEFAULT_SITE_URL;
    }
    return parsed.origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE = {
  url: normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL),
  name: "Swaraj Ingale",
  shortName: "Swaraj.dev",
  alternateNames: ["Swaraj", "Swaraj-Ingale09"],
  jobTitle: "Backend Engineer",
  tagline: "Backend Engineer — Python, Django & Scalable Systems",
  description:
    "Official portfolio of Swaraj Ingale — Backend Engineer specializing in Python, Django, DRF, FastAPI, PostgreSQL, Redis, Docker, and scalable backend architectures. Explore ResumeForge, AcademiaAI, SYNAPSE-ONE, NexusIDE, and live engineering standards.",
  email: "swarajingale33@gmail.com",
  github: "https://github.com/Swaraj-Ingale09",
  linkedin: "https://www.linkedin.com/in/swaraj-ingale/",
  googleVerification:
    process.env.GOOGLE_SITE_VERIFICATION?.trim() ||
    "x4MpR_qXhJ_b5BE2BNGzHB_AFOFoEDlEemHU4X1BXdY",
} as const;
