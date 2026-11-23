import { Metadata } from "next";
import MobileHero from "@/components/services/mobile-app/MobileHero";
import MobileStats from "@/components/services/mobile-app/MobileStats";
import MobilePlatforms from "@/components/services/mobile-app/MobilePlatforms";
import MobileBentoGrid from "@/components/services/mobile-app/MobileBentoGrid";
import MobileRoadmap from "@/components/services/mobile-app/MobileRoadmap";
import MobilePricing from "@/components/services/mobile-app/MobilePricing";
import MobileFaqCta from "@/components/services/mobile-app/MobileFaqCta";

export const metadata: Metadata = {
  title: "Mobile App Development Company | iOS & Android Engineering | Kodetri Technologies",
  description:
    "Engineering high-performance native iOS, Android, and cross-platform Flutter/React Native mobile applications with 60 FPS fluid interactions, offline-first SQLite, and guaranteed App Store approval.",
  alternates: {
    canonical: "/mobile-app",
  },
  openGraph: {
    title: "Mobile App Development Services | Kodetri Technologies",
    description:
      "Transform your product vision into responsive, intuitive mobile apps for Apple iOS and Google Android platforms.",
    url: "https://www.kodetri.com/mobile-app",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Mobile Application Development",
  provider: {
    "@type": "Organization",
    name: "Kodetri Technologies",
    url: "https://www.kodetri.com",
    logo: "https://www.kodetri.com/sublogo.webp",
  },
  areaServed: ["IN", "US", "AE", "GB"],
  description:
    "High-performance native iOS, Android, and cross-platform Flutter/React Native mobile development with dedicated cloud APIs, admin panels, and full source code ownership.",
};

export default function MobileAppPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <MobileHero />
      <MobileStats />
      <MobilePlatforms />
      <MobileBentoGrid />
      <MobileRoadmap />
      <MobilePricing />
      <MobileFaqCta />
    </main>
  );
}
