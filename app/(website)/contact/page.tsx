import CommonBanner from "@/components/about-us/CommonBanner";
import ContactUs from "@/components/contact/contactus";
import { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "Contact Kodetri Technologies - IT & Web Design in Indore",
  description: "Contact Kodetri Technologies in Indore, India for custom software development, responsive web design, and mobile app solutions. Our expert IT team is ready to help your business grow.",
  alternates: {
    canonical: "/contact",
  },
};

export default function page() {
  return (
    <div className="bg-white">
      <Script id="contact-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "mainEntity": {
            "@type": "Organization",
            "name": "Kodetri Technologies",
            "url": "https://www.kodetri.com"
          }
        })}
      </Script>
      <Script id="local-business-schema" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "LocalBusiness",
          "name": "Kodetri Technologies",
          "image": "https://www.kodetri.com/logo.png",
          "@id": "https://www.kodetri.com/#organization",
          "url": "https://www.kodetri.com",
          "telephone": "+918817854361",
          "address": {
            "@type": "PostalAddress",
            "addressLocality": "Indore",
            "addressRegion": "Madhya Pradesh",
            "addressCountry": "IN"
          },
          "openingHours": "Mo-Fr 09:00-17:00",
          "logo": "https://www.kodetri.com/logo.png",
          "sameAs": [
            "https://www.linkedin.com/company/kodetri-technologies",
            "https://www.facebook.com/KodetriTechnologies"
          ]
        })}
      </Script>
      <CommonBanner
        title="Contact Kodetri Technologies"
        imageUrl="/img/banner.webp"
        height="h-[450px]"
        subtitle="Have a question or a project in mind? Reach out to Kodetri Technologies, Indore's premier IT solutions provider. Whether you need a blazing-fast static website, a custom web application, or a cutting-edge mobile app, our expert team is here to turn your vision into reality. We offer free initial consultations and tailor solutions for startups and enterprises alike. Contact us today via phone, email, or the form below, and let's start building your next digital masterpiece."
      />
      <ContactUs />
    </div>
  );
}
