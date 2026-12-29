import AboutCompany from "@/components/about-us/AboutCompany";
import MissionVission from "@/components/about-us/MissionVission";
import CommonBanner from "@/components/about-us/CommonBanner";
import ServicesSection from "@/components/services/ServicesSection";
import ServiceGrid from "@/components/services/ServiceGrid";
import StaticWebsiteSection from "@/components/services/StaticWebsiteSection";
import StaticWebsitePricing from "@/components/services/StaticWebsitePricing";
import QualityCommitment from "@/components/services/QualityCommitment";
import StaticWebsiteFeatures from "@/components/services/StaticWebsiteFeatures";
import Faq from "@/components/services/faq";
import StaticWebsiteBestSuited from "@/components/services/StaticWebsiteBestSuited";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Static Website Design | Fast & Secure",
  description: "Get a lightning-fast, secure, and cost-effective static website. Perfect for small businesses and landing pages.",
  alternates: {
    canonical: "/static-website",
  },
  openGraph: {
    title: "Static Website Design | Fast & Secure | Kodetri Technologies",
    description: "Lightning-fast, secure, and cost-effective static websites for small businesses and landing pages.",
    url: "https://www.kodetri.com/static-website",
    siteName: "Kodetri Technologies",
    type: "website",
    images: ["/sublogo.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Static Website Design | Kodetri Technologies",
    description: "Lightning-fast, secure, and cost-effective static websites for small businesses and landing pages.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};



  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Static Website Design & Development",
    "description": "Lightning-fast, highly secure, and cost-effective static website solutions designed for startups, small businesses, and landing pages.",
    "provider": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "url": "https://www.kodetri.com"
    },
    "areaServed": ["IN", "US", "AE", "GB"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Static Website Packages",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Basic Static Plan" },
          "price": "2990",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Business Static Plan" },
          "price": "6990",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Professional Static Plan" },
          "price": "14990",
          "priceCurrency": "INR"
        }
      ]
    }
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "What is a static website?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "A static website displays fixed content and does not rely on databases or server-side processing. This makes it fast, secure, and easy to maintain."
        }
      },
      {
        "@type": "Question",
        "name": "Who should choose a static website?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Static websites are ideal for startups, small businesses, portfolios, and informational websites that do not require frequent updates."
        }
      },
      {
        "@type": "Question",
        "name": "Are static websites mobile-friendly?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. We design static websites with responsive layouts so they work seamlessly on mobiles, tablets, and desktops."
        }
      },
      {
        "@type": "Question",
        "name": "Is a static website good for SEO?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Absolutely. Static websites are SEO-friendly because search engines can easily crawl and index their content, helping improve search visibility."
        }
      }
    ]
  };

export default function page() {
  return (
      
      
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <CommonBanner 
        title="Static Website Services" 
        imageUrl="/img/banner.webp" 
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
      <StaticWebsiteSection heading="What is a Static Website?" desc1="A static website is a type of website that consists of fixed web pages. The content remains the same for every visitor and does not change unless it is manually updated by a web developer." desc2="Static websites are non-editable for end users. This means the website owner cannot update text, images, or layout without having basic knowledge of web technologies such as HTML, CSS, and JavaScript." desc3="If you are looking for a simple, fast, and cost-effective online presence, a static website is an excellent choice. However, if you need editable content or advanced functionality, we recommend exploring our Dynamic Website Solutions." desc4="At Kodetri, we provide professionally designed static website solutions tailored to your business goals, brand identity, and budget. Our static websites are optimized for performance, security, and modern design standards." />
      <StaticWebsiteFeatures />
      <StaticWebsitePricing />
      <QualityCommitment />
      
      <Faq />
      <StaticWebsiteBestSuited />
    </div>
  );
}
