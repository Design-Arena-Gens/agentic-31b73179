import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Ana de Armas - Spotlight Portfolio",
  description:
    "A cinematic overview of Ana de Armas featuring career highlights, filmography, and curated insights.",
  openGraph: {
    title: "Ana de Armas - Spotlight Portfolio",
    description:
      "Explore the trajectory of Ana de Armas from Havana to Hollywood with timelines, filmography, and key performances.",
    url: "https://agentic-31b73179.vercel.app",
    siteName: "Ana de Armas Spotlight",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ana de Armas - Spotlight Portfolio",
    description:
      "Chart the ascent of Ana de Armas with milestone timelines, standout roles, and critical quotes.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} theme-body`}>
        {children}
      </body>
    </html>
  );
}
