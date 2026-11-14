import HeroSection from "@/components/HeroSection";
import ServicesUI from "@/components/Service";
import About from "@/components/About";
import WhyChooseUs from "@/components/WhyChooseUs";
import DevelopmentProcess from "@/components/DevelopmentProcess";
import Portfolio from "@/components/portfolio";
import Industries from "@/components/Industries";
import Package from "@/components/Package";
import Testimonial from "@/components/Testimonial";
import Faq from "@/components/faq";
import Blog from "@/components/Blog";
import Cta from "@/components/Cta";
import { Suspense } from "react";
import BlogSkeleton from "@/components/BlogSkeleton";
import PortfolioSkeleton from "@/components/PortfolioSkeleton";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kodetri Technologies | Best Website Development Company in Indore",
  description: "Kodetri Technologies is a leading website development company in Indore, MP. We build high-speed web design, custom web applications, e-commerce stores, and mobile apps for startups and enterprises.",
  keywords: [
    "Website Development Company in Indore",
    "Web Design Company in Indore",
    "Software Development Company Indore",
    "Best Website Developers in Indore",
    "IT Company Indore",
    "Web Developers Vijay Nagar Indore",
    "Kodetri Technologies"
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Kodetri Technologies | Best Website Development Company in Indore",
    description: "Leading website development and custom software company based in Indore, MP. Build faster, rank higher, and scale seamlessly.",
    url: "https://www.kodetri.com",
    type: "website",
    images: ["/sublogo.webp"],
  },
};

export const revalidate = 1800; // ISR cache for 30 minutes

export default function Home() {
  return (
    <div className="overflow-x-hidden w-full">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Core IT Services & Solutions */}
      <ServicesUI />

      {/* 3. About Us & Company Overview */}
      <About />

      {/* 4. Why Partner with Kodetri (USPs & Guarantees) */}
      <WhyChooseUs />

      {/* 5. Agile Development Process (How We Work) */}
      <DevelopmentProcess />

      {/* 6. Case Studies & Featured Work Portfolio */}
      <Suspense fallback={<PortfolioSkeleton />}>
        <Portfolio />
      </Suspense>

      {/* 7. Industry Domains We Serve */}
      <Industries />

      {/* 8. Engagement & Pricing Packages */}
      <Package />

      {/* 9. Client Reviews & Testimonials */}
      <Testimonial />

      {/* 10. Frequently Asked Questions */}
      <Faq />

      {/* 11. Latest Tech Insights & Blog */}
      <Suspense fallback={<BlogSkeleton />}>
        <Blog />
      </Suspense>

      {/* 12. Final Closing Call-To-Action Banner */}
      <Cta />
    </div>
  );
}
