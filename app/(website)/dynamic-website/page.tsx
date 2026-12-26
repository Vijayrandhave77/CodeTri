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
import DynamicWebsiteSection from "@/components/services/dynamic-website/DynamicWebsiteSection";
import DynamicWebsitePricing from "@/components/services/dynamic-website/DynamicWebsitePricing";
import DynamicWebsiteFeatures from "@/components/services/dynamic-website/DynamicWebsiteFeatures";
import DynamicContact from "@/components/services/dynamic-website/DynamicContact";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Dynamic Website Development",
  description: "Build powerful, scalable, and interactive dynamic websites with Kodetri Technologies. Custom solutions using the latest web technologies.",
  alternates: {
    canonical: "/dynamic-website",
  },
  openGraph: {
    title: "Dynamic Website Development | Kodetri Technologies",
    description: "Build powerful, scalable, and interactive dynamic websites with Kodetri Technologies.",
    url: "https://www.kodetri.com/dynamic-website",
    siteName: "Kodetri Technologies",
    type: "website",
    images: ["/sublogo.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dynamic Website Development | Kodetri Technologies",
    description: "Build powerful, scalable, and interactive dynamic websites with Kodetri Technologies.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};



  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Dynamic Web Application Development",
    "description": "Scalable, full-stack, and interactive dynamic web applications with secure admin panels, modern databases, and fast load times.",
    "provider": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "url": "https://www.kodetri.com"
    },
    "areaServed": ["IN", "US", "AE", "GB"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Dynamic Website Packages",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Basic Dynamic Plan" },
          "price": "4490",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Business Dynamic Plan" },
          "price": "9990",
          "priceCurrency": "INR"
        },
        {
          "@type": "Offer",
          "itemOffered": { "@type": "Service", "name": "Professional Dynamic Plan" },
          "price": "19990",
          "priceCurrency": "INR"
        }
      ]
    }
  };

export default function page() {
  return (
      
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <CommonBanner 
        title="Dynamic Website Services" 
        imageUrl="/img/banner.webp" 
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
      <DynamicWebsiteSection />
      <DynamicWebsiteFeatures />
      <DynamicWebsitePricing />
     
      
      <Faq />
       <QualityCommitment />
      <DynamicContact />
    </div>
  );
}
