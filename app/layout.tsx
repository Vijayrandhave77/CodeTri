import type { Metadata } from "next";
import { Geist, Geist_Mono, Hammersmith_One } from "next/font/google";
import "./globals.css";
import "./main.css"
import Header from "@/components/Header";
import Footer from "../components/Footer";
import Script from "next/script";
import AosInit from "@/components/AosInit";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const hammersmithOne = Hammersmith_One({
  weight: "400",
  variable: "--font-hammersmith",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kodetri Technologies",
  description: "Innovation in Every Line of Code",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <Script
          strategy="afterInteractive"
          src="https://www.googletagmanager.com/gtag/js?id=G-QEHKZM7B2C"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-QEHKZM7B2C');
          `}
        </Script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${hammersmithOne.variable} antialiased`}
      >
        <AosInit />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
