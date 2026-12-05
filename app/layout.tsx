import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AnnouncementBar } from "@/components/layout/AnnouncementBar";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RoomFinder — Find Your Perfect Stay",
  description:
    "Discover amazing hotels and apartments in Lagos. Easy discovery, honest prices in naira, and support when you need it.",
  metadataBase: new URL("https://roomfinder.ng"),
  openGraph: {
    title: "RoomFinder — Find Your Perfect Stay",
    description:
      "Discover amazing hotels and apartments in Lagos.",
    url: "https://roomfinder.ng",
    siteName: "RoomFinder",
    type: "website",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-white text-slate-800">
        <Header />
        <AnnouncementBar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
