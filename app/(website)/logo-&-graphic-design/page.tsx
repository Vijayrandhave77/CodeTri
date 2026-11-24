import { Metadata } from "next";
import UiUxHero from "@/components/services/ui-ux/UiUxHero";
import UiUxDoubleDiamond from "@/components/services/ui-ux/UiUxDoubleDiamond";
import UiUxDesignSystemShowcase from "@/components/services/ui-ux/UiUxDesignSystemShowcase";
import UiUxSolutions from "@/components/services/ui-ux/UiUxSolutions";
import UiUxPricing from "@/components/services/ui-ux/UiUxPricing";
import UiUxFaqCta from "@/components/services/ui-ux/UiUxFaqCta";

export const metadata: Metadata = {
  title: "UI/UX Design Studio & Product Interface Architecture | Kodetri Technologies",
  description:
    "Human-centered UI/UX design, interactive Figma prototypes, componentized design systems with tokens, and high-conversion web & mobile product interfaces.",
  alternates: {
    canonical: "/logo-&-graphic-design",
  },
  openGraph: {
    title: "UI/UX Design & Digital Product Design | Kodetri Technologies",
    description:
      "Transform complex user journeys into high-converting web and mobile experiences with Kodetri's senior UI/UX design team.",
    url: "https://www.kodetri.com/logo-&-graphic-design",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "UI/UX Design & Product Architecture",
  provider: {
    "@type": "Organization",
    name: "Kodetri Technologies",
    url: "https://www.kodetri.com",
    logo: "https://www.kodetri.com/sublogo.webp",
  },
  areaServed: ["IN", "US", "AE", "GB"],
  description:
    "End-to-end UI/UX product design, mobile app interfaces, SaaS web application dashboards, design systems with tokens, and corporate branding.",
};

export default function UiUxDesignPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <UiUxHero />
      <UiUxDoubleDiamond />
      <UiUxDesignSystemShowcase />
      <UiUxSolutions />
      <UiUxPricing />
      <UiUxFaqCta />
    </main>
  );
}
