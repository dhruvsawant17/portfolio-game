import type { Metadata } from "next";
import { Orbitron, Inter } from "next/font/google";
import "./globals.css";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-heading",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Dhruv Sawant | Generative AI Engineer",
  description: "Portfolio of Dhruv Sawant - Generative AI Engineer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${orbitron.variable} ${inter.variable} scroll-smooth`}
    >
      <body className="bg-black text-white font-[var(--font-body)] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}