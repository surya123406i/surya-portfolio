import type { Metadata, Viewport } from "next";
import {
  Caveat,
  Inter,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { PROFILE } from "@/data/profile";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(PROFILE.contacts.siteUrl),
  title: {
    default: `${PROFILE.brand} (${PROFILE.name}) — Full-Stack, AI/ML & Security Portfolio`,
    template: `%s · ${PROFILE.brand}`,
  },
  description:
    "Hikaru — Personal portfolio and freelancing studio of Surya Praveen Vadapalli. Computer Science (AI & ML) developer building, breaking, and securing web, AI, and full-stack systems.",
  keywords: [
    "Hikaru",
    "Surya Praveen Vadapalli",
    "Full-Stack Developer",
    "AI ML Developer",
    "Cybersecurity",
    "Ethical Hacker",
    "Freelance Web Developer",
    "Next.js Portfolio",
    "IRIS AI Assistant",
    "SIH26146",
  ],
  authors: [{ name: PROFILE.name }],
  creator: PROFILE.brand,
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    title: `${PROFILE.brand} — I build, break, and secure systems.`,
    description: PROFILE.intro,
    siteName: PROFILE.brand,
  },
  twitter: {
    card: "summary_large_image",
    title: `${PROFILE.brand} · ${PROFILE.name}`,
    description: PROFILE.intro,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${PROFILE.contacts.siteUrl}/#website`,
        url: PROFILE.contacts.siteUrl,
        name: PROFILE.brand,
        inLanguage: "en",
      },
      {
        "@type": "Person",
        "@id": `${PROFILE.contacts.siteUrl}/#person`,
        name: PROFILE.name,
        alternateName: PROFILE.brand,
        jobTitle: "Full-Stack Developer, AI/ML Developer & Cybersecurity Builder",
        description: PROFILE.intro,
        alumniOf: {
          "@type": "EducationalOrganization",
          name: PROFILE.education.institution,
        },
        address: {
          "@type": "PostalAddress",
          addressLocality: PROFILE.location.city,
          addressCountry: "IN",
        },
        knowsAbout: [
          "C",
          "Java",
          "Python",
          "JavaScript",
          "TypeScript",
          "HTML",
          "CSS",
          "React",
          "Next.js",
          "Node.js",
          "Express.js",
          "MongoDB",
          "Android Studio",
          "Linux",
          "Networking Fundamentals",
          "Machine Learning",
          "Cybersecurity",
        ],
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} ${caveat.variable}`}
    >
      <body className="antialiased">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
