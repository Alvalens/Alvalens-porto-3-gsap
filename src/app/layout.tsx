import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import { PageTransitionProvider } from "@/components/page-transition";
import { deployedUrl, indexable, site } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["italic", "normal"],
  weight: ["400", "700", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(deployedUrl ?? site.url),
  title: {
    default: `${site.shortName} — ${site.role}`,
    template: `%s — ${site.shortName}`,
  },
  description: site.description,
  applicationName: "Alvalens",
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  keywords: [
    "Alvalen Shafelbilyunazra",
    "Alvalen Shafel",
    "Alvalens",
    "full-stack software engineer",
    "AI engineer",
    "Next.js developer",
    "Java Spring Boot developer",
    "software engineer Indonesia",
    "Intervyou founder",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.shortName,
    title: `${site.shortName} — ${site.role}`,
    description: site.description,
    locale: "en_US",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${site.shortName} — portfolio` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.shortName} — ${site.role}`,
    description: site.description,
    images: ["/og-image.png"],
  },
  robots: indexable ? { index: true, follow: true } : { index: false, follow: false },
};

// Structured data so search engines (and recruiter tools) can read who this is.
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  alternateName: ["Alvalen Shafel", "Alvalens"],
  url: site.url,
  image: `${site.url}/images/alvalen-portrait.png`,
  email: `mailto:${site.email}`,
  jobTitle: site.role,
  description: site.description,
  address: { "@type": "PostalAddress", addressLocality: "Malang", addressRegion: "East Java", addressCountry: "ID" },
  worksFor: [
    { "@type": "Organization", name: "Vouch Technology" },
    { "@type": "Organization", name: "Intervyou", url: "https://www.intervyou.me" },
  ],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Universitas Negeri Malang" },
  knowsAbout: ["Next.js", "React", "TypeScript", "Node.js", "Java Spring Boot", "PostgreSQL", "RAG", "Multi-agent AI systems"],
  sameAs: [site.github, site.linkedin, site.instagram],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      className={`${geistSans.variable} ${playfairDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
        />
        <PageTransitionProvider>{children}</PageTransitionProvider>
      </body>
    </html>
  );
}
