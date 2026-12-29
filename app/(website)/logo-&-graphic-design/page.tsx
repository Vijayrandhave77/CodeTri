import CommonBanner from "@/components/about-us/CommonBanner";
import Faq from "@/components/services/faq";
import Logodesigncompany from "@/components/services/logo-and-graphic-design/Logodesigncompany";
import LogoGetInTouch from "@/components/services/logo-and-graphic-design/Logodesigngetintouch";
import LogoDesignPortfolio from "@/components/services/logo-and-graphic-design/logodesignportfolio";
import Logodesignpricing from "@/components/services/logo-and-graphic-design/Logodesignpricing";
import Logodesignservice from "@/components/services/logo-and-graphic-design/Logodesignservice";
import WhyChooseForDesign from "@/components/services/logo-and-graphic-design/Whychoosefordesign";
import Whychooseforlogodesign from "@/components/services/logo-and-graphic-design/Whychooseforlogodesign";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Logo & UI/UX Graphic Design",
  description: "Elevate your brand with custom logo design, comprehensive brand identity, and intuitive UI/UX design crafted by Kodetri Technologies.",
  alternates: {
    canonical: "/logo-&-graphic-design",
  },
  openGraph: {
    title: "Logo & Graphic Design Services | Kodetri Technologies",
    description: "Elevate your brand with custom logo design, comprehensive brand identity, and intuitive UI/UX design crafted by Kodetri Technologies.",
    url: "https://www.kodetri.com/logo-&-graphic-design",
    siteName: "Kodetri Technologies",
    type: "website",
    images: ["/sublogo.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Logo & UI/UX Graphic Design | Kodetri Technologies",
    description: "Custom logo design, brand identity, and intuitive UI/UX design by Kodetri Technologies.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};

const designServiceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Logo & UI/UX Graphic Design",
  description: "Custom logo design, brand identity, and intuitive UI/UX graphic design services.",
  provider: {
    "@type": "Organization",
    name: "Kodetri Technologies",
    url: "https://www.kodetri.com",
  },
  areaServed: ["IN", "US", "AE", "GB"],
};

export default function page() {
  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(designServiceSchema) }}
      />
      <CommonBanner
        title="Logo And Graphic Design"
        imageUrl="/img/banner.webp"
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />

      <Logodesigncompany />
      <WhyChooseForDesign />

      <Logodesignpricing />
      <LogoDesignPortfolio />
      <Whychooseforlogodesign />
      <Logodesignservice />
      <Faq />
      <LogoGetInTouch />

    </div>
  );
}
