import AboutCompany from "@/components/about-us/AboutCompany";
import CommonBanner from "@/components/about-us/CommonBanner";
import MissionVision from "@/components/about-us/MissionVission";
import GetInTouch from "@/components/about-us/GetInTouch";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute: "About Us | Web & Mobile App Development in Indore | Kodetri Technologies",
  },
  description: "Discover Kodetri Technologies: an IT services & digital product studio in Indore serving clients globally. We build custom software, web, and mobile apps.",
  keywords: [
    "About Kodetri Technologies",
    "Software Development Company in Indore",
    "Web Development Indore",
    "Mobile App Development Company India",
    "Custom Software Studio",
    "Global IT Services Provider"
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Kodetri Technologies – Web & Mobile Engineering Studio",
    description: "Discover our story, engineering principles, and how we build web, mobile, and custom software for clients in Indore and worldwide.",
    url: "https://www.kodetri.com/about",
    siteName: "Kodetri Technologies",
    images: [
      {
        url: "/img/about_team_modern.jpg",
        width: 1200,
        height: 630,
        alt: "Kodetri Technologies engineering team collaborating in studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Kodetri Technologies | Software & App Studio",
    description: "Crafting high-performance web, custom software, and mobile apps for businesses in Indore and globally.",
    images: ["/img/about_team_modern.jpg"],
  },
};

export default function AboutPage() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "@id": "https://www.kodetri.com/about#webpage",
        "url": "https://www.kodetri.com/about",
        "name": "About Kodetri Technologies | Web & Mobile Development in Indore",
        "description": "Kodetri Technologies is a digital product studio and IT services firm in Indore, India, building modern web and mobile applications for global clients.",
        "isPartOf": {
          "@type": "WebSite",
          "@id": "https://www.kodetri.com/#website",
          "url": "https://www.kodetri.com",
          "name": "Kodetri Technologies"
        },
        "breadcrumb": {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://www.kodetri.com"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "About Us",
              "item": "https://www.kodetri.com/about"
            }
          ]
        },
        "mainEntity": { "@id": "https://www.kodetri.com/#organization" }
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://www.kodetri.com/#organization",
        "name": "Kodetri Technologies",
        "url": "https://www.kodetri.com/",
        "logo": "https://www.kodetri.com/sublogo.webp",
        "image": "https://www.kodetri.com/img/about_team_modern.jpg",
        "email": "kodetritechnologies@gmail.com",
        "telephone": "+918817854361",
        "priceRange": "$$",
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
          "latitude": "22.7196",
          "longitude": "75.8577"
        },
        "hasMap": "https://maps.google.com/?q=22.7196,75.8577",
        "areaServed": [
          { "@type": "City", "name": "Indore" },
          { "@type": "State", "name": "Madhya Pradesh" },
          { "@type": "Country", "name": "India" },
          { "@type": "Country", "name": "United States" },
          { "@type": "Country", "name": "United Arab Emirates" },
          { "@type": "Country", "name": "United Kingdom" }
        ],
        "knowsAbout": [
          "Web Development",
          "Mobile App Development",
          "Next.js Development",
          "React Native",
          "Custom Software Solutions",
          "Full Stack Engineering",
          "UI/UX Design",
          "Cloud Services & APIs"
        ]
      }
    ]
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      {/* 1. Header Banner */}
      <CommonBanner
        tag="ABOUT KODETRI"
        title="Engineering Reliable Software for Indore & Global Businesses"
        imageUrl="/img/banner.webp"
        height="min-h-[220px] md:min-h-[260px]"
        subtitle="Kodetri Technologies is a digital product studio in Indore, India. We design, build, and scale high-performance web and mobile applications for startups and enterprises worldwide."
      />

      {/* 2. Story + Who We Help + Trust Stats + Team Note */}
      <AboutCompany />

      {/* 3. Purpose & Principles (3 Clean Cards) */}
      <MissionVision />

      {/* 4. Let's Talk CTA */}
      <GetInTouch />
    </div>
  );
}
