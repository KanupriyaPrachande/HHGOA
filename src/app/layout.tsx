import type { Metadata } from "next";
import { Anton, Space_Grotesk } from "next/font/google";
import "./globals.css";

const anton = Anton({ 
  subsets: ["latin"],
  variable: "--font-anton",
  weight: "400",
});

const space = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "HH Goa 2026 Frame Generator",
  description: "Create your branded HH Goa 2026 PFP Frame or Builder ID Card.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${anton.variable} ${space.variable} font-space antialiased bg-hhgoa-sand min-h-screen relative`}>
        <div className="absolute inset-0 bg-noise pointer-events-none mix-blend-overlay z-50"></div>
        {children}
      </body>
    </html>
  );
}
