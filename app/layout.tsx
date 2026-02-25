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
  title: {
    default: "Kodetri Technologies | Custom Software & Web Design India",
    template: "%s | Kodetri Technologies",
  },
  description: "Kodetri Technologies provides high-quality custom software development, professional web design, and mobile app solutions in India. Innovation in every line of code.",
  keywords: ["Software Development India", "Web Design Company India", "Mobile App Development", "IT Consulting India", "Full Stack Development", "Kodetri Technologies"],
  authors: [{ name: "Kodetri Technologies", url: "https://code-tri.vercel.app" }],
  creator: "Kodetri Technologies",
  publisher: "Kodetri Technologies",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://code-tri.vercel.app"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kodetri Technologies | Custom Software & Web Design India",
    description: "Empowering businesses with cutting-edge web and mobile applications. Partner with the best development agency in India.",
    url: "https://code-tri.vercel.app",
    siteName: "Kodetri Technologies",
    images: [
      {
        url: "/sublogo.png", // Using sublogo.png as OG image as it's available
        width: 800,
        height: 600,
        alt: "Kodetri Technologies Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kodetri Technologies | Innovating Software Solutions",
    description: "Innovation in Every Line of Code. Leading Development Agency.",
    images: ["/sublogo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Kodetri Technologies",
              "url": "https://code-tri.vercel.app",
              "logo": "https://code-tri.vercel.app/sublogo.png",
              "sameAs": [
                "https://www.facebook.com/kodetri",
                "https://www.linkedin.com/company/kodetri",
                "https://twitter.com/kodetri"
              ],
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91-XXXXXXXXXX",
                "contactType": "customer service",
                "areaServed": "IN",
                "availableLanguage": "en"
              }
            })
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "Kodetri Technologies",
              "url": "https://code-tri.vercel.app",
              "potentialAction": {
                "@type": "SearchAction",
                "target": "https://code-tri.vercel.app/blog?q={search_term_string}",
                "query-input": "required name=search_term_string"
              }
            })
          }}
        />
        {children}
        <Footer />
      </body>
    </html>
  );
}
