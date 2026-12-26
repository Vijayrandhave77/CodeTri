import React from "react";
import ProjectSubmissionForm from "@/components/partner/ProjectSubmissionForm";
import Testimonial from "@/components/Testimonial";
import Faq from "@/components/faq";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partner With Us | Outsource Projects",
  description: "Looking to outsource your next big project? Partner with Kodetri Technologies for top-tier Web, Mobile, and UI/UX development solutions.",
  alternates: {
    canonical: "/partner",
  },
  openGraph: {
    title: "Partner With Us | Kodetri Technologies",
    description: "Looking to outsource your next big project? Partner with Kodetri Technologies for top-tier Web, Mobile, and UI/UX development solutions.",
    url: "https://www.kodetri.com/partner",
    siteName: "Kodetri Technologies",
    type: "website",
    images: ["/sublogo.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Partner With Us | Kodetri Technologies",
    description: "Outsource Web, Mobile, and UI/UX development projects to Kodetri Technologies.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};

const partnerPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Partner With Us | Kodetri Technologies",
  url: "https://www.kodetri.com/partner",
  description: "White-label and dedicated team outsourcing partnerships for Web, Mobile, and UI/UX development.",
  provider: {
    "@type": "Organization",
    name: "Kodetri Technologies",
    url: "https://www.kodetri.com",
  },
};

export default function PartnerPage() {
  return (
    <div className="overflow-x-hidden w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(partnerPageSchema) }}
      />
      {/* Custom Hero for Partner Page */}
      <section className="relative bg-[#0B1C3D] py-24 lg:py-32 flex items-center justify-center overflow-hidden">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10">
          <div className="absolute top-10 left-10 w-40 h-40 bg-blue-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-teal-400 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Scale Your Agency.<br className="hidden md:block"/> <span className="text-[#26C6DA]">Outsource to the Best.</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10">
            Whether you need a dedicated team or a white-label partner, we deliver high-quality web and mobile applications on time and within budget.
          </p>
        </div>
      </section>

      {/* Main Form Section */}
      <ProjectSubmissionForm />

      {/* Trust Builders */}
      <div className="bg-white">
        <Testimonial />
        <Faq />
      </div>
    </div>
  );
}
