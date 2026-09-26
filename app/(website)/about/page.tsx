import AboutCompany from "@/components/about-us/AboutCompany";
import MissionVission from "@/components/about-us/MissionVission";
import CommonBanner from "@/components/about-us/CommonBanner";
import GetInTouch from "@/components/about-us/GetInTouch";
import Whatwedo from "@/components/about-us/whatwedo";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "About Kodetri Technologies – IT Solutions & Web Development",
  description: "Kodetri Technologies – A leading Indian IT services company. We empower businesses with web, mobile & UX solutions using cutting-edge tech. Contact us!",
  alternates: {
    canonical: "/about",
  },
};

export default function page() {
  return (
    <div className="bg-white">
      <Script id="about-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "url": "https://www.kodetri.com/about",
              "name": "About Kodetri Technologies",
              "description": "Kodetri Technologies is an Indian IT services company providing web, mobile, and UX solutions.",
              "mainEntity": { "@id": "https://www.kodetri.com/#org" }
            },
            {
              "@type": "Organization",
              "@id": "https://www.kodetri.com/#org",
              "name": "Kodetri Technologies",
              "url": "https://www.kodetri.com/",
              "logo": "https://www.kodetri.com/logo.png",
              "email": "info@kodetri.com",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "Indore", 
                "addressLocality": "Indore",
                "addressRegion": "Madhya Pradesh",
                "postalCode": "452001",
                "addressCountry": "IN"
              },
              "telephone": "+918817854361"
            }
          ]
        })}
      </Script>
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
