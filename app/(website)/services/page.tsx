import AboutCompany from "@/components/about-us/AboutCompany";
import MissionVission from "@/components/about-us/MissionVission";
import CommonBanner from "@/components/about-us/CommonBanner";
import ServicesSection from "@/components/services/ServicesSection";
import ServiceGrid from "@/components/services/ServiceGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services | Strategic IT Solutions | Kodetri Technologies",
  description: "Explore our comprehensive range of IT services, including web development, mobile app solutions, and digital transformation strategies tailored for your business.",
  alternates: {
    canonical: "/services",
  },
};



  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "name": "Kodetri Technologies IT Services",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Web Development in Indore",
        "url": "https://www.kodetri.com/website-development-company-in-indore"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Static Website Development",
        "url": "https://www.kodetri.com/static-website"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": "Dynamic Web Application Development",
        "url": "https://www.kodetri.com/dynamic-website"
      },
      {
        "@type": "ListItem",
        "position": 4,
        "name": "Mobile App Development",
        "url": "https://www.kodetri.com/mobile-app"
      },
      {
        "@type": "ListItem",
        "position": 5,
        "name": "WordPress Development",
        "url": "https://www.kodetri.com/wordpress-development"
      },
      {
        "@type": "ListItem",
        "position": 6,
        "name": "UI/UX & Graphic Design",
        "url": "https://www.kodetri.com/logo-&-graphic-design"
      }
    ]
  };

export default function page() {
  return (
      
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <CommonBanner 
        title="Services" 
        imageUrl="/img/banner.webp" 
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
      <ServicesSection />
    </div>
  );
}
