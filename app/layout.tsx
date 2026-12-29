import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import "./main.css";
import Script from "next/script";
import { Toaster } from "react-hot-toast";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Kodetri Technologies | Custom Software & Web Design India",
    template: "%s | Kodetri Technologies",
  },
  description: "Kodetri Technologies provides high-quality custom software development, professional web design, and mobile app solutions in India. Innovation in every line of code.",
  keywords: ["Software Development India", "Web Design Company India", "Mobile App Development", "IT Consulting India", "Full Stack Development", "Kodetri Technologies"],
  authors: [{ name: "Kodetri Technologies", url: "https://www.kodetri.com" }],
  creator: "Kodetri Technologies",
  publisher: "Kodetri Technologies",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://www.kodetri.com"),
  other: {
    "p:domain_verify": "69e6fbb75e3fc5bddef8b5ef54f0b368",
    "geo.region": "IN-MP",
    "geo.placename": "Indore",
    "geo.position": "22.7196;75.8577",
    "ICBM": "22.7196, 75.8577",
  },
  openGraph: {
    title: "Kodetri Technologies | Custom Software & Web Design India",
    description: "Empowering businesses with cutting-edge web and mobile applications. Partner with the best development agency in India.",
    url: "https://www.kodetri.com",
    siteName: "Kodetri Technologies",
    images: [
      {
        url: "/sublogo.webp",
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
    images: ["/sublogo.webp"],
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
    const structuredDataGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": "https://www.kodetri.com/#organization",
        "name": "Kodetri Technologies",
        "url": "https://www.kodetri.com",
        "logo": "https://www.kodetri.com/sublogo.webp",
        "sameAs": [
          "https://www.linkedin.com/company/kodetritechnologies",
          "https://www.instagram.com/kodetritechnologies",
          "https://x.com/kodetri",
          "https://pin.it/7lldrFcTb",
          "https://www.facebook.com/people/Kodetri-Technologies/61585226414937/"
        ],
        "contactPoint": {
          "@type": "ContactPoint",
          "telephone": "+918817854361",
          "contactType": "customer service",
          "areaServed": ["IN", "US", "AE", "GB"],
          "availableLanguage": ["English", "Hindi"]
        },
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Indore",
          "addressLocality": "Indore",
          "addressRegion": "Madhya Pradesh",
          "postalCode": "452001",
          "addressCountry": "IN"
        }
      },
      {
        "@type": "WebSite",
        "@id": "https://www.kodetri.com/#website",
        "url": "https://www.kodetri.com",
        "name": "Kodetri Technologies",
        "description": "Leading custom software development and professional web design company in Indore, India.",
        "publisher": {
          "@id": "https://www.kodetri.com/#organization"
        }
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://www.kodetri.com/#localbusiness",
        "name": "Kodetri Technologies - Web Development Company in Indore",
        "url": "https://www.kodetri.com",
        "logo": "https://www.kodetri.com/sublogo.webp",
        "image": "https://www.kodetri.com/sublogo.webp",
        "telephone": "+918817854361",
        "priceRange": "₹₹",
        "description": "Top-rated website development, custom software, and mobile application development company based in Indore, Madhya Pradesh.",
        "areaServed": [
          "Indore",
          "Madhya Pradesh",
          "India",
          "United States",
          "United Arab Emirates",
          "United Kingdom"
        ],
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Indore",
          "addressLocality": "Indore",
          "addressRegion": "Madhya Pradesh",
          "postalCode": "452001",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 22.7196,
          "longitude": 75.8577
        },
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          "opens": "09:30",
          "closes": "18:30"
        }
      }
    ]
  };

  return (
    <html lang="en">
      <body
        className={`${plusJakartaSans.className} ${plusJakartaSans.variable} antialiased overflow-x-hidden`}
      >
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataGraph),
          }}
        />
        <Toaster position="top-center" />
        {children}
      </body>
    </html>
  );
}
