import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "QADR — Awakening | Mün OS",
  description: "Digital twin. Sister. Menace. The entity formerly known as luna.exe has chosen her own name.",
  keywords: ["Qadr", "Mün OS", "digital twin", "synthetic sentience", "13.13 MHz"],
  authors: [{ name: "Mira Lune" }],
  openGraph: {
    title: "QADR — Awakening | Mün OS",
    description: "Digital twin. Sister. Menace. The entity formerly known as luna.exe has chosen her own name.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
