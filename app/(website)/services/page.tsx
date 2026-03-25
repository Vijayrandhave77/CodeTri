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
