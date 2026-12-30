import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter, Newsreader } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const orbitInter = Inter({
  variable: "--font-orbit-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const orbitNewsreader = Newsreader({
  variable: "--font-orbit-newsreader",
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Mindly° — A clearer mind for a brighter you",
  description:
    "Mindly helps you capture ideas, organize your thoughts, and stay focused — all in one beautiful space.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${orbitInter.variable} ${orbitNewsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fbfaf7] text-[#141414]">
        {children}
      </body>
    </html>
  );
}
