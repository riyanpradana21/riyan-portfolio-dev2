import type { Metadata } from "next";
import "./globals.css";
import { Poppins } from "next/font/google";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  // Title yang mengandung Nama + Role Utama agar mudah diindex Google
  title: {
    default: "I Putu Riyan Pradana | Software Engineer & UI/UX Designer",
    template: "%s | Riyan.Dev",
  },

  // Deskripsi yang lebih ringkas dan mengandung kata kunci strategis
  description:
    "Software Engineer yang berbasis di Bali, spesialis dalam pengembangan Web Modern (Next.js, Laravel) dan UI/UX Design. Fokus pada solusi sistem skalabel seperti POS dan Company Profile Website.",

  // Kata kunci untuk membantu crawler
  keywords: [
    "I Putu Riyan Pradana",
    "Riyan Pradana",
    "Software Engineer Bali",
    "Web Developer Bali",
    "Next.js Developer Indonesia",
    "UI/UX Designer Bali",
    "Next Js Developer Bali",
  ],

  // Metadata untuk tampilan saat link dibagikan (WhatsApp, LinkedIn, Twitter)
  openGraph: {
    title: "I Putu Riyan Pradana | Software Engineer Portfolio",
    description:
      "Explore modern web projects, UI/UX designs, and software solutions built with Next.js and Laravel.",
    url: "", // Ganti dengan domain asli kamu nanti
    siteName: "Riyan.Dev Portfolio",
    images: [
      {
        url: "../public/images/og-image.png", // Pastikan kamu punya file gambar ini di folder public (1200x630px)
        width: 1200,
        height: 630,
        alt: "I Putu Riyan Pradana Portfolio",
      },
    ],
    locale: "id_ID",
    type: "website",
  },

  // Metadata khusus untuk Twitter/X
  twitter: {
    card: "summary_large_image",
    title: "I Putu Riyan Pradana | Software Engineer",
    description:
      "Building scalable web applications and intuitive UI/UX designs.",
    images: ["../public/images/og-image.png"],
  },

  // Memberitahu robot mesin pencari untuk mengindex halaman ini
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={poppins.className}>{children}</body>
    </html>
  );
}
