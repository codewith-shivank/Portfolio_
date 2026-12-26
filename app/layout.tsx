import type { Metadata } from "next";
import { DM_Mono } from "next/font/google";
import "./globals.css";
import ScrollProgress from "../components/ScrollProgress";
import { identity, socials } from "../lib/identity";

const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://codewithshivank.dev"),
  title: "Shivank — Full-Stack Developer",
  keywords: ["Shivank", "full-stack developer", "MERN", "React", "Three.js"],
  alternates: { canonical: "/" },
  icons: { icon: "/favicon.svg" },
  description:
    "Portfolio of Shivank, a BCA student and full-stack MERN developer building web applications and interactive browser experiences.",
  openGraph: {
    title: "Shivank — Full-Stack Developer",
    description:
      "Selected web projects, skills, and contact details for Shivank, a full-stack MERN developer.",
    type: "website",
    url: "https://codewithshivank.dev",
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivank — Full-Stack Developer",
    description:
      "Selected web projects, skills, and contact details for Shivank, a full-stack MERN developer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: identity.name,
    alternateName: identity.handle,
    jobTitle: identity.role,
    url: "https://codewithshivank.dev",
    sameAs: socials.map((social) => social.url),
  };

  return (
    <html lang="en" className={dmMono.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
