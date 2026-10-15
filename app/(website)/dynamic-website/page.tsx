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
  title: "Dynamic Website Development | Kodetri Technologies",
  description: "Build powerful, scalable, and interactive dynamic websites with Kodetri Technologies. Custom solutions using the latest web technologies.",
  alternates: {
    canonical: "/dynamic-website",
  },
};


export default function page() {
  return (
    <div>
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
