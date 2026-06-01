import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { portfolioData } from "@/data/portfolio";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: `${portfolioData.name} — ${portfolioData.role}`,
  description: portfolioData.tagline,
  keywords: [portfolioData.name, portfolioData.role, ...portfolioData.skills.technical],
  authors: [{ name: portfolioData.name }],
  openGraph: {
    title: `${portfolioData.name} — ${portfolioData.role}`,
    description: portfolioData.tagline,
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-[#020817] text-gray-100 antialiased">
        {children}
      </body>
    </html>
  );
}
