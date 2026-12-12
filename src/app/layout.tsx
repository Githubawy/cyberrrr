import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import BackToTop from "@/components/BackToTop";
import InteractiveBackground from "@/components/InteractiveBackground";
import "./globals.css";
import { Suspense } from "react";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://omarqasim.is-a.dev"),
  title: {
    default: "Omar Qasim | Penetration Tester & AZMUTH Co-Founder",
    template: "%s | Omar Qasim",
  },
  description:
    "Omar Qasim, Penetration Tester and Co-Founder & CTO of AZMUTH in Egypt. Explore web security assessments, software projects, and network engineering work.",
  authors: [{ name: "Omar Qasim" }],
  verification: {
    google: "sC9LgfuGY2EMKL-AcjIvlLUfy8EReNP4FQ6b_8XfSYc",
  },
  keywords: [
    "Omar Qasim",
    "Omar Qasim portfolio",
    "penetration tester",
    "security researcher",
    "cybersecurity",
    "penetration testing",
    "vulnerability assessment",
    "network engineering",
    "CTF",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://omarqasim.is-a.dev",
    siteName: "Omar Qasim",
    title: "Omar Qasim | Penetration Tester & AZMUTH Co-Founder",
    description:
      "Omar Qasim, Penetration Tester and Co-Founder & CTO of AZMUTH in Egypt. Explore web security assessments, software projects, and network engineering work.",
    images: [
      {
        url: "/profile.jpg",
        width: 1024,
        height: 1280,
        alt: "Omar Qasim",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Omar Qasim | Penetration Tester & AZMUTH Co-Founder",
    description:
      "Omar Qasim, Penetration Tester and Co-Founder & CTO of AZMUTH in Egypt. Explore web security assessments, software projects, and network engineering work.",
    images: ["/profile.jpg"],
  },
};

/* Break-out-proof serialization: escapes </script>, &, and U+2028/2029 so
   even if schema data ever becomes dynamic it cannot escape the script tag. */
const safeJsonLd = (value: object): string =>
  JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

/* Structured data: tells Google this site is the identity page for Omar Qasim */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://omarqasim.is-a.dev/#person",
  name: "Omar Qasim",
  alternateName: "Omar Mahmoud Qasim",
  jobTitle: ["Penetration Tester", "Co-Founder & CTO"],
  description:
    "Omar Qasim is a Penetration Tester and Co-Founder & CTO of AZMUTH, an Egyptian technology company.",
  url: "https://omarqasim.is-a.dev",
  image: "https://omarqasim.is-a.dev/profile.jpg",
  knowsAbout: [
    "Penetration Testing",
    "Vulnerability Assessment",
    "Network Security",
    "Network Engineering",
    "Web Application Security",
  ],
  sameAs: [
    "https://github.com/Githubawy",
    "https://www.linkedin.com/in/omarqasim/",
    "https://www.upwork.com/freelancers/~01fc5c0390db831dd6",
    "https://pro.fiverr.com/s/mmmdVL9",
    "https://contra.com/omar_qasim_ggsaxbpv",
    "https://www.freelancer.com/u/omarqasim55",
    "https://hackerone.com/phill0",
    "https://bugcrowd.com/h/phill0",
    "https://yeswehack.com/hunters/OmarQasim",
    "https://app.intigriti.com/researcher/profile/omarqasim",
  ],
  worksFor: {
    "@type": "Organization",
    name: "AZMUTH",
    url: "https://www.linkedin.com/company/azmuth-electronics/",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Benha University",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-background text-text-primary">
        <InteractiveBackground />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(personJsonLd) }}
        />
        <Suspense fallback={<div className="h-16" />}>
          <Navbar />
        </Suspense>
        <main>{children}</main>
        <BackToTop />
      </body>
    </html>
  );
}
