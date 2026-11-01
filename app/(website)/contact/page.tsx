import CommonBanner from "@/components/about-us/CommonBanner";
import ContactUs from "@/components/contact/contactus";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Kodetri Technologies | Custom Software & Web Development Agency",
  description: "Partner with Kodetri Technologies for custom software development, modern web applications, and mobile solutions. Serving clients across India and globally from our development center in Indore.",
  keywords: [
    "Custom Software Development Company",
    "Web Development Agency India",
    "Mobile App Development Company",
    "Hire Dedicated Developers India",
    "Website Development Company Indore",
    "Offshore Software Development",
    "Kodetri Technologies Contact"
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Kodetri Technologies | Custom Software & Web Development Agency",
    description: "Partner with Kodetri Technologies for custom software development, modern web applications, and mobile solutions across India and globally.",
    url: "https://www.kodetri.com/contact",
    siteName: "Kodetri Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/sublogo.webp",
        width: 1200,
        height: 630,
        alt: "Contact Kodetri Technologies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Kodetri Technologies | Custom Software & Web Development Agency",
    description: "Partner with Kodetri Technologies for custom software development, modern web applications, and mobile solutions across India and globally.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};

export default function page() {
  const contactPageSchema = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "url": "https://www.kodetri.com/contact",
    "mainEntity": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "url": "https://www.kodetri.com",
      "telephone": "+918817854361",
      "email": "kodetritechnologies@gmail.com"
    }
  };

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "ProfessionalService"],
    "@id": "https://www.kodetri.com/#localbusiness",
    "name": "Kodetri Technologies",
    "alternateName": "Kodetri Technologies Indore",
    "image": "https://www.kodetri.com/sublogo.webp",
    "logo": "https://www.kodetri.com/sublogo.webp",
    "url": "https://www.kodetri.com",
    "telephone": "+918817854361",
    "email": "kodetritechnologies@gmail.com",
    "priceRange": "₹₹",
    "currenciesAccepted": "INR, USD",
    "paymentAccepted": "Cash, Credit Card, Bank Transfer, UPI",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Indore, Madhya Pradesh",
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
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "09:30",
        "closes": "18:30"
      }
    ],
    "areaServed": [
      "Worldwide",
      "India",
      "United States",
      "United Kingdom",
      "Middle East",
      "Indore",
      "Madhya Pradesh"
    ],
    "sameAs": [
      "https://www.linkedin.com/company/kodetritechnologies",
      "https://www.instagram.com/kodetritechnologies",
      "https://x.com/kodetri",
      "https://pin.it/7lldrFcTb",
      "https://www.facebook.com/people/Kodetri-Technologies/61585226414937/"
    ]
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <CommonBanner
        title="Contact Kodetri Technologies"
        imageUrl="/img/banner.webp"
        height="h-[450px]"
        subtitle="Have a project in mind or looking for a dedicated tech partner? From startups in India to growing businesses worldwide, our engineering team delivers scalable web, mobile, and custom software solutions. Get in touch for a free consultation."
      />
      <ContactUs />
    </div>
  );
}
