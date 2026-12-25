import type { Metadata } from "next";
import "./globals.css";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "RIYAN.DEV — I Putu Riyan Pradana | DevOps Engineer",
    template: "%s | RIYAN.DEV",
  },
  description:
    "DevOps Engineer based in Bali, Indonesia. Focused on Linux systems, server infrastructure, CI/CD automation, monitoring, observability, and DevSecOps.",
  keywords: [
    "I Putu Riyan Pradana",
    "RIYAN.DEV",
    "DevOps Engineer Bali",
    "Linux System Administrator",
    "Infrastructure Engineer Indonesia",
    "DevSecOps",
    "Docker",
    "Proxmox",
    "CI/CD",
    "Next.js",
  ],
  openGraph: {
    title: "RIYAN.DEV — Building, Automating & Securing Digital Infrastructure",
    description:
      "Personal portfolio & technical blog of I Putu Riyan Pradana, DevOps Engineer in Bali, Indonesia.",
    url: siteUrl,
    siteName: "RIYAN.DEV",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "RIYAN.DEV — DevOps Engineer Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RIYAN.DEV — DevOps Engineer",
    description:
      "Building, Automating & Securing Digital Infrastructure.",
    images: ["/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="font-sans antialiased bg-[#080D1A] text-[#F8FAFC] selection:bg-[#00C9FF]/30 selection:text-white">
        {children}
      </body>
    </html>
  );
}
