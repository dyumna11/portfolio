import type { Metadata } from "next";

import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Dyumna Negi | AI/ML & Software Engineer",
  description: "Portfolio of Dyumna Negi, an AI/ML Engineer and Software Engineer building intelligent systems and full-stack applications.",
  keywords: ["AI", "Machine Learning", "Software Engineer", "Portfolio", "Next.js", "React", "TypeScript", "FastAPI", "PyTorch", "NLP", "Computer Vision"],
  authors: [{ name: "Dyumna Negi" }],
  openGraph: {
    title: "Dyumna Negi | AI/ML & Software Engineer",
    description: "I build scalable AI applications, full-stack products, and intelligent systems that solve real-world problems.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dyumna Negi | AI/ML & Software Engineer",
    description: "I build scalable AI applications, full-stack products, and intelligent systems that solve real-world problems.",
  }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-[#09090B] text-[#F4F4F5]">
        {children}
      </body>
    </html>
  );
}
