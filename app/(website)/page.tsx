import HeroSection from "@/components/HeroSection";
import TrustHighlights from "@/components/TrustHighlights";
import ServicesUI from "@/components/Service";
import About from "@/components/About";
import Portfolio from "@/components/portfolio";
import DevelopmentProcess from "@/components/DevelopmentProcess";
import Technology2 from "@/components/Technology2";
import IndustriesWeServe from "@/components/IndustriesWeServe";
import Testimonial from "@/components/Testimonial";
import Faq from "@/components/faq";
import Cta from "@/components/Cta";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="overflow-x-hidden w-full">
      {/* 01 Hero Section */}
      <HeroSection />

      {/* 02 Trust & Company Highlights */}
      <TrustHighlights />

      {/* 03 Our Services */}
      <ServicesUI />

      {/* 04 About Kodetri */}
      <About />

      {/* 05 Featured Projects */}
      <Portfolio />

      {/* 06 Development Process */}
      <DevelopmentProcess />

      {/* 07 Technologies We Use */}
      <Technology2 />

      {/* 08 Industries We Serve */}
      <IndustriesWeServe />

      {/* 09 Testimonials (if available) */}
      <Testimonial />

      {/* 10 FAQs */}
      <Faq />

      {/* 11 Final Contact CTA */}
      <Cta />

      {/* 12 Footer is rendered by layout.tsx right below */}
    </div>
  );
}
