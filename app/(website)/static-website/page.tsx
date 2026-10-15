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
  title: "Static Website Design | Fast & Secure | Kodetri Technologies",
  description: "Get a lightning-fast, secure, and cost-effective static website. Perfect for small businesses and landing pages.",
  alternates: {
    canonical: "/static-website",
  },
};


export default function page() {
  return (
    <div>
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
