import type { Metadata } from "next";
import { Geist, Cormorant_Garamond } from "next/font/google";
import RootLayout from "@/components/layouts/RootLayout";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Energy Project Consultants | Strategic Energy Development",
  description:
    "Energy Project Consultants combines over $75 billion in transaction experience with disciplined reserve-focused development strategies to identify and operate high-potential energy opportunities.",
  keywords:
    "energy investment, oil gas development, reserve assets, Walter Dunn, institutional energy",
  openGraph: {
    title: "Energy Project Consultants",
    description: "Strategic Energy Development Backed by Decades of Proven Execution",
    type: "website",
  },
};

export default function Layout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${cormorant.variable} dark`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased overflow-x-hidden">
        <RootLayout>{children}</RootLayout>
      </body>
    </html>
  );
}
