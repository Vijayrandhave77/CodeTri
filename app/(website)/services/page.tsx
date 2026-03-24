
import AboutCompany from "@/components/about-us/AboutCompany";
import MissionVission from "@/components/about-us/MissionVission";
import CommonBanner from "@/components/about-us/CommonBanner";
import ServicesSection from "@/components/services/ServicesSection";
import ServiceGrid from "@/components/services/ServiceGrid";


export default function page() {
  return (
    <div>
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
