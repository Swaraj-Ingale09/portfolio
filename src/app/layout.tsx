import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Playfair_Display, DM_Sans, DM_Mono } from "next/font/google";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import MotionProvider from "../components/MotionProvider";
import VisitorTracker from "../components/VisitorTracker";
import { safeJsonLd } from "@/lib/sanitize";
import { SITE } from "@/lib/site";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmMono = DM_Mono({
  variable: "--font-dm-mono",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} | ${SITE.tagline}`,
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  keywords: [
    SITE.name,
    "Swaraj-Ingale09",
    "Backend Engineer",
    "Full-Stack Developer",
    "Python Developer",
    "Django Developer",
    "Django REST Framework",
    "FastAPI",
    "Next.js",
    "TypeScript",
    "PostgreSQL",
    "Redis",
    "Docker",
    "ResumeForge",
    "AcademiaAI",
    "SYNAPSE-ONE",
    "NexusIDE",
    "NVIDIA",
    "Portfolio",
  ],
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${SITE.name} | ${SITE.jobTitle}`,
    description: SITE.description,
    url: SITE.url,
    siteName: SITE.name,
    type: "profile",
    firstName: "Swaraj",
    lastName: "Ingale",
    username: "Swaraj-Ingale09",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE.name} | ${SITE.jobTitle}`,
    description: SITE.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  verification: SITE.googleVerification
    ? { google: SITE.googleVerification }
    : undefined,
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: "#faf7f2",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      "@id": `${SITE.url}/#profilepage`,
      url: SITE.url,
      name: `${SITE.name} — Official Portfolio`,
      isPartOf: { "@id": `${SITE.url}/#website` },
      mainEntity: { "@id": `${SITE.url}/#person` },
      inLanguage: "en-US",
    },
    {
      "@type": "Person",
      "@id": `${SITE.url}/#person`,
      name: SITE.name,
      alternateName: [...SITE.alternateNames],
      url: SITE.url,
      image: {
        "@type": "ImageObject",
        url: `${SITE.url}/profile.png`,
        caption: SITE.name,
      },
      jobTitle: SITE.jobTitle,
      description: SITE.description,
      email: `mailto:${SITE.email}`,
      sameAs: [SITE.github, SITE.linkedin],
      knowsAbout: [
        "Python",
        "Django",
        "Django REST Framework",
        "FastAPI",
        "Next.js",
        "React",
        "TypeScript",
        "PostgreSQL",
        "Redis",
        "Celery",
        "Docker",
        "System Design",
        "Web Security",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      name: SITE.name,
      alternateName: [SITE.shortName, `${SITE.name} Portfolio`],
      url: SITE.url,
      publisher: { "@id": `${SITE.url}/#person` },
      inLanguage: "en-US",
    },
    {
      "@type": "ItemList",
      name: "Selected Software Engineering Projects",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: "ResumeForge",
            author: { "@id": `${SITE.url}/#person` },
            description:
              "AI resume builder & ATS optimizer with 16 templates, live ATS scoring, and AI mock interviews.",
            codeRepository: "https://github.com/Swaraj-Ingale09/ResumeForge",
            programmingLanguage: ["TypeScript", "Python"],
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "SoftwareApplication",
            name: "AcademiaAI",
            author: { "@id": `${SITE.url}/#person` },
            applicationCategory: "EducationalApplication",
            description:
              "AI-powered academic integrity platform with 9 analysis modules including plagiarism detection, AI content detection, and writing analysis.",
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "SoftwareSourceCode",
            name: "SYNAPSE-ONE",
            author: { "@id": `${SITE.url}/#person` },
            description:
              "Persistent multi-model AI workstation with durable PostgreSQL-backed jobs, SSE event streaming, and an MCP server.",
            codeRepository: "https://github.com/Swaraj-Ingale09/SYNAPSE-ONE",
            programmingLanguage: ["Python"],
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "SoftwareSourceCode",
            name: "NexusIDE",
            author: { "@id": `${SITE.url}/#person` },
            description:
              "Browser-based IDE with Code X-Ray step-by-step execution visualization and Docker-sandboxed multi-language execution.",
            codeRepository: "https://github.com/Swaraj-Ingale09/NexusIDE",
            programmingLanguage: ["Python", "TypeScript"],
          },
        },
      ],
    },
  ],
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const headerStore = await headers();
  const nonce = headerStore.get("x-nonce") ?? undefined;

  return (
    <html
      lang="en"
      className={`${playfair.variable} ${dmSans.variable} ${dmMono.variable} h-full antialiased`}
      style={{ colorScheme: "light" }}
      suppressHydrationWarning
    >
      <head>
        <link rel="me" href={SITE.github} />
        <link rel="me" href={SITE.linkedin} />
        <link rel="author" href="/humans.txt" />
        <Script
          id="gtm"
          strategy="afterInteractive"
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-WJVWHWRK');`,
          }}
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0S1BZB6YJG"
          strategy="afterInteractive"
          nonce={nonce}
        />
        <Script
          id="ga4"
          strategy="afterInteractive"
          nonce={nonce}
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-0S1BZB6YJG');`,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col grain">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-WJVWHWRK"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <script
          type="application/ld+json"
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: safeJsonLd(structuredData) }}
        />
        <MotionProvider>{children}</MotionProvider>
        {/* Private visitor insights: same-origin beacon, see /insights. */}
        <VisitorTracker />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
