import { Metadata } from "next";
import ServiceHero from "@/components/service/ServiceHero";
import ServicesSection from "@/components/service/ServicesSection";
import DevelopmentProcess from "@/components/service/DevelopmentProcess";
import TechStack from "@/components/service/TechStack";
import IndustriesServed from "@/components/service/IndustriesServed";
import WhyChooseUs from "@/components/service/WhyChooseUs";
import OurApproach from "@/components/service/OurApproach";
import ClientTestimonials from "@/components/service/ClientTestimonials";
import ServiceFaq from "@/components/service/ServiceFaq";
import ServiceCTA from "@/components/service/ServiceCTA";

export const metadata: Metadata = {
  title: "IT Services & Software Engineering",
  description:
    "Explore Kodetri's IT services: custom web development, mobile apps, software architecture, WordPress e-commerce, UI/UX design, and AI automation.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "IT Services & Software Engineering | Kodetri Technologies",
    description: "Custom web development, mobile apps, WordPress e-commerce, UI/UX design, and AI automation.",
    url: "https://www.kodetri.com/services",
    siteName: "Kodetri Technologies",
    type: "website",
    images: ["/sublogo.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "IT Services & Software Engineering | Kodetri Technologies",
    description: "Custom web development, mobile apps, WordPress e-commerce, UI/UX design, and AI automation.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};

const servicePageSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "IT & Software Development Services",
  provider: {
    "@type": "Organization",
    name: "Kodetri Technologies",
    url: "https://www.kodetri.com",
    logo: "https://www.kodetri.com/sublogo.png",
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Kodetri Core Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Web Development",
          description:
            "Custom business websites, web applications, and responsive platforms built with modern architectures.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Mobile App Development",
          description:
            "High-performance native iOS, Android, and cross-platform mobile applications.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Custom Software Development",
          description:
            "Enterprise admin panels, business intelligence dashboards, and custom cloud management systems.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "WordPress & E-commerce",
          description:
            "Custom WordPress CMS development, WooCommerce architectures, and online stores.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "UI/UX Design",
          description:
            "Human-centric user interface design, mobile app UX, wireframing, and interactive prototyping in Figma.",
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "AI Development & Integration",
          description:
            "AI-powered features, smart conversational chatbots, and automated business workflows.",
        },
      },
    ],
  },
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      {/* Schema.org Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicePageSchema) }}
      />

      {/* 1. Hero Section */}
      <ServiceHero />

      {/* 2. Our Core Services */}
      <ServicesSection />

      {/* 3. Our Development Process */}
      <DevelopmentProcess />

      {/* 4. Technologies We Use */}
      <TechStack />

      {/* 5. Industries We Serve */}
      <IndustriesServed />

      {/* 6. Why Choose Kodetri Technologies? */}
      <WhyChooseUs />

      {/* 7. Our Approach */}
      <OurApproach />

      {/* 8. Client Testimonials */}
      <ClientTestimonials />

      {/* 9. Frequently Asked Questions */}
      <ServiceFaq />

      {/* 10. Final CTA */}
      <ServiceCTA />
    </main>
  );
}
