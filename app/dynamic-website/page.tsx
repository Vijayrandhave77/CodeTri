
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


export default function page() {
  return (
    <div>
      <CommonBanner 
        title="Dynamic Website Services" 
        imageUrl="/img/aboutbanner.png" 
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
      <StaticWebsiteSection />
      <StaticWebsiteFeatures />
      <StaticWebsitePricing />
      <QualityCommitment />
      
      <Faq />
      <StaticWebsiteBestSuited />
    </div>
  );
}
