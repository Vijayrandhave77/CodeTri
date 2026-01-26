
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
import DevelopmentPricing from "@/components/services/mobileapp/DevelopmentPricing";
import InvestmentBenefits from "@/components/services/mobileapp/InvestmentBenefits";
import DevelopmentWorkflow from "@/components/services/mobileapp/DevelopmentWorkflow";
import IPhoneAppSection from "@/components/services/mobileapp/IPhoneAppSection";
import AndroidAppSection from "@/components/services/mobileapp/AndroidAppSection";


export default function page() {
  return (
    <div>
      <CommonBanner 
        title="Mobile App Development Service " 
        imageUrl="/img/banner.jpeg" 
        // lineColor="border-green-500"
        height="h-[400px]"
         subtitle=" We are dedicated to providing the best service with our professional team."
      />
      <DevelopmentPricing />
      <InvestmentBenefits />
      <IPhoneAppSection />
      <AndroidAppSection />
        <DevelopmentWorkflow />
    </div>
  );
}
