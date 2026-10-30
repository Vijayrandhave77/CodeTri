import CommonBanner from "@/components/about-us/CommonBanner";
import Faq from "@/components/services/faq";
import Logodesignpricing from "@/components/services/logo-and-graphic-design/Logodesignpricing";
import WhyChooseForDesign from "@/components/services/logo-and-graphic-design/Whychoosefordesign";
import Wordpressdevelopment from "@/components/services/wordpress/Wordpressdevelopment";
import Wordpressdevelopmentservice from "@/components/services/wordpress/Wordpressdevelopmentservice";
import Wordpressdevelopmentwebsite from "@/components/services/wordpress/Wordpressdevelopmentwebsite";
import Wordpresspricing from "@/components/services/wordpress/Wordpresspricing";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "WordPress Development Services | Kodetri Technologies",
  description: "Scalable, secure, and SEO-friendly WordPress development solutions. From custom themes to complex e-commerce integrations.",
  alternates: {
    canonical: "/word-press",
  },
};



  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "name": "WordPress Website Development",
    "description": "Professional custom WordPress development, bespoke theme design, WooCommerce integrations, and high-security CMS solutions.",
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
        title="WordPress Development" 
        imageUrl="/img/banner.webp" 
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
      <Wordpressdevelopment/>
      <Wordpressdevelopmentservice/>
      <Wordpressdevelopmentwebsite/>
            <Wordpresspricing/>

      <Faq/>
    
    </div>
  );
}
