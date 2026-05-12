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
  title: "ALPHATech - IT Integration Solutions for Moroccan SMEs",
  description:
    "ALPHATech is a leading IT integration company in Morocco, providing end-to-end hardware and software solutions including cloud computing, cybersecurity, custom development, and IT consulting for SMEs.",
  keywords: [
    "ALPHATech",
    "IT Integration",
    "Morocco",
    "SME",
    "Hardware Solutions",
    "Software Development",
    "Cloud Migration",
    "Cybersecurity",
    "Casablanca",
  ],
  authors: [{ name: "ALPHATech" }],
  openGraph: {
    title: "ALPHATech - IT Integration Solutions",
    description:
      "Empowering Moroccan SMEs with smart technology solutions. Hardware, software, cloud, and cybersecurity.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-[#0a0a0f] text-white`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
