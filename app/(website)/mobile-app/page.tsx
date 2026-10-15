import CommonBanner from "@/components/about-us/CommonBanner";
import DevelopmentPricing from "@/components/services/mobileapp/DevelopmentPricing";
import InvestmentBenefits from "@/components/services/mobileapp/InvestmentBenefits";
import DevelopmentWorkflow from "@/components/services/mobileapp/DevelopmentWorkflow";
import IPhoneAppSection from "@/components/services/mobileapp/IPhoneAppSection";
import AndroidAppSection from "@/components/services/mobileapp/AndroidAppSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mobile App Development | Android & iOS | Kodetri Technologies",
  description: "Transform your ideas into high-performance mobile applications. Expert Flutter and React Native development for Android and iOS platforms.",
  alternates: {
    canonical: "/mobile-app",
  },
};


export default function page() {
  return (
    <div>
      <CommonBanner
        title="Mobile App Development Service "
        imageUrl="/img/banner.webp"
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
