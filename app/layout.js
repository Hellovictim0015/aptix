import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/company";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const DESCRIPTION =
  "AptiX is an exam-preparation app for SSC, Banking, Railways and Police aspirants. Concept notes, formulas, worked examples and topic-wise practice tests for Quantitative Aptitude, Reasoning, English and General Awareness in English and Hindi.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AptiX — Government Exam Preparation App (SSC, Banking, Railways)",
    template: "%s | AptiX",
  },
  description: DESCRIPTION,
  applicationName: "AptiX",
  keywords: [
    "AptiX",
    "government exam preparation app",
    "sarkari naukri preparation",
    "SSC CGL preparation",
    "SSC CHSL preparation",
    "banking exam preparation",
    "IBPS PO preparation",
    "railway exam preparation",
    "RRB NTPC preparation",
    "police exam preparation",
    "quantitative aptitude practice",
    "reasoning practice questions",
    "English verbal ability",
    "general awareness MCQs",
    "practice tests in Hindi",
    "topic wise MCQ tests",
    "सरकारी नौकरी की तैयारी",
  ],
  authors: [{ name: "TechByteX", url: "https://techbytex.in" }],
  creator: "TechByteX",
  publisher: "AptiX",
  openGraph: {
    type: "website",
    siteName: "AptiX",
    locale: "en_IN",
    title: "AptiX — Crack your government exam, one topic at a time",
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: "AptiX — Crack your government exam, one topic at a time",
    description: DESCRIPTION,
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
  category: "education",
};

export const viewport = {
  themeColor: "#16213A",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
