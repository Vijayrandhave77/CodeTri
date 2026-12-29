import CommonBanner from "@/components/about-us/CommonBanner";
import DevelopmentPricing from "@/components/services/mobileapp/DevelopmentPricing";
import InvestmentBenefits from "@/components/services/mobileapp/InvestmentBenefits";
import DevelopmentWorkflow from "@/components/services/mobileapp/DevelopmentWorkflow";
import IPhoneAppSection from "@/components/services/mobileapp/IPhoneAppSection";
import AndroidAppSection from "@/components/services/mobileapp/AndroidAppSection";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mobile App Development | Android & iOS",
  description: "Transform your ideas into high-performance mobile applications. Expert Flutter and React Native development for Android and iOS platforms.",
  alternates: {
    canonical: "/mobile-app",
  },
  openGraph: {
    title: "Mobile App Development | Android & iOS | Kodetri Technologies",
    description: "Expert Flutter and React Native mobile app development for Android and iOS platforms.",
    url: "https://www.kodetri.com/mobile-app",
    siteName: "Kodetri Technologies",
    type: "website",
    images: ["/sublogo.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mobile App Development | Kodetri Technologies",
    description: "Expert Flutter and React Native mobile app development for Android and iOS platforms.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};



  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "Mobile Application Development",
    "description": "High-performance iOS and Android mobile app development using React Native and Flutter with cloud backends and seamless user experience.",
    "provider": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "url": "https://www.kodetri.com"
    },
    "areaServed": ["IN", "US", "AE", "GB"]
  };

export default function page() {
  return (
      
    <div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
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
