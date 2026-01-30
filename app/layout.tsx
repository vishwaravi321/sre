import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { ThemeProvider } from "@/contexts/ThemeContext";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SRE as a Service | Professional Site Reliability Engineering for MSME Startups",
  description: "Expert Site Reliability Engineering services tailored for MSME tech startups. Build scalable, reliable infrastructure without the overhead.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <Navbar />
          <main className="min-h-screen bg-white dark:bg-black">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}

