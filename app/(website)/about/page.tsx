import AboutCompany from "@/components/about-us/AboutCompany";
import MissionVission from "@/components/about-us/MissionVission";
import CommonBanner from "@/components/about-us/CommonBanner";
import GetInTouch from "@/components/about-us/GetInTouch";
import Whatwedo from "@/components/about-us/whatwedo";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Kodetri Technologies – IT Solutions & Web Development",
  description: "Kodetri Technologies – A leading Indian IT services company. We empower businesses with web, mobile & UX solutions using cutting-edge tech. Contact us!",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Kodetri Technologies",
    description: "Kodetri Technologies – A leading Indian IT services company. We empower businesses with web, mobile & UX solutions using cutting-edge tech.",
    url: "https://www.kodetri.com/about",
  },
};

export default function page() {
  const aboutSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "AboutPage",
        "url": "https://www.kodetri.com/about",
        "name": "About Kodetri Technologies",
        "description": "Kodetri Technologies is an Indian IT services company providing web, mobile, and UX solutions.",
        "mainEntity": { "@id": "https://www.kodetri.com/#organization" }
      },
      {
        "@type": "ProfessionalService",
        "@id": "https://www.kodetri.com/#organization",
        "name": "Kodetri Technologies",
        "url": "https://www.kodetri.com/",
        "logo": "https://www.kodetri.com/sublogo.webp",
        "email": "kodetritechnologies@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Indore",
          "addressLocality": "Indore",
          "addressRegion": "Madhya Pradesh",
          "postalCode": "452001",
          "addressCountry": "IN"
        },
        "telephone": "+918817854361",
        "priceRange": "$$"
      }
    ]
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />
      <CommonBanner
        title="About Kodetri Technologies"
        imageUrl="/img/banner.webp"
        height="h-[450px]"
        subtitle="Kodetri Technologies is a premier IT solutions provider dedicated to empowering businesses with innovative technology and strategic digital excellence."
      />

      <AboutCompany />
      <MissionVission />
      <Whatwedo />
      <GetInTouch />
    </div>
  );
}
