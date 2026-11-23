import { Metadata } from "next";
import WordpressHero from "@/components/services/wordpress/WordpressHero";
import WordpressSpeedBattle from "@/components/services/wordpress/WordpressSpeedBattle";
import WordpressFeatureRows from "@/components/services/wordpress/WordpressFeatureRows";
import WordpressWhyChoose from "@/components/services/wordpress/WordpressWhyChoose";
import WordpressPackages from "@/components/services/wordpress/WordpressPackages";
import WordpressFaqCta from "@/components/services/wordpress/WordpressFaqCta";

export const metadata: Metadata = {
  title: "Custom WordPress Development & WooCommerce Engineering | Kodetri Technologies",
  description:
    "Bespoke zero-bloat WordPress theme development, custom Gutenberg blocks, headless architectures, and scalable WooCommerce e-commerce stores optimized for sub-second page speed.",
  alternates: {
    canonical: "/wordpress-development",
  },
  openGraph: {
    title: "Custom WordPress & WooCommerce Development | Kodetri Technologies",
    description:
      "Enterprise WordPress development without the bloat. Custom themes, Gutenberg blocks, and high-conversion WooCommerce stores.",
    url: "https://www.kodetri.com/wordpress-development",
  },
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "WordPress Website Development",
  provider: {
    "@type": "Organization",
    name: "Kodetri Technologies",
    url: "https://www.kodetri.com",
    logo: "https://www.kodetri.com/sublogo.webp",
  },
  areaServed: ["IN", "US", "AE", "GB"],
  description:
    "Professional custom WordPress development, bespoke theme design, custom Gutenberg blocks, WooCommerce integrations, and high-security CMS solutions.",
};

export default function WordpressDevelopmentPage() {
  return (
    <main className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <WordpressHero />
      <WordpressSpeedBattle />
      <WordpressFeatureRows />
      <WordpressWhyChoose />
      <WordpressPackages />
      <WordpressFaqCta />
    </main>
  );
}
