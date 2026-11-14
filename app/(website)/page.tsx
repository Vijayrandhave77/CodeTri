import HeroSection from "@/components/HeroSection";
import ServicesUI from "@/components/Service";
import About from "@/components/About";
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
  title: {
    absolute: "Best Website Development Company in Indore | Kodetri",
  },
  description:
    "Kodetri Technologies is Indore's top website development & software company. We craft fast, scalable websites, web apps & mobile apps. Get a free quote today!",
  keywords: [
    "Website Development Company in Indore",
    "Web Design Company in Indore",
    "Software Development Company Indore",
    "Best Website Developers in Indore",
    "IT Company Indore",
    "Web Developers Vijay Nagar Indore",
    "Custom Web Application Indore",
    "Kodetri Technologies"
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Best Website Development Company in Indore | Kodetri Technologies",
    description:
      "Top-rated website development and custom software agency in Indore, MP. Build faster, rank higher, and scale seamlessly.",
    url: "https://www.kodetri.com",
    type: "website",
    images: [
      {
        url: "/sublogo.webp",
        alt: "Kodetri Technologies - Website Development Company in Indore",
      },
    ],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What kind of projects does Kodetri Technologies work on?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Kodetri Technologies specializes in custom website development, scalable SaaS platforms, enterprise web applications, e-commerce stores, and cross-platform mobile apps for startups and growing enterprises.",
      },
    },
    {
      "@type": "Question",
      name: "Why choose Kodetri as your website development company in Indore?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Kodetri Technologies is a leading IT and web development company based in Indore, MP. We offer 100% source code ownership, agile sprint deliveries, dedicated senior developers, and robust post-launch support.",
      },
    },
    {
      "@type": "Question",
      name: "Can you redesign or speed up an existing website?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, absolutely. We redesign and re-architect existing websites with modern user interfaces, ultra-fast loading speed (Core Web Vitals optimized), mobile-first responsiveness, and conversion-focused architectures.",
      },
    },
    {
      "@type": "Question",
      name: "How do you decide project timelines and milestones?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "We assess the scope, design complexity, feature set, and third-party integrations required for your project. After initial discovery, we establish clear milestones and deliver updates in structured 2-week agile sprints.",
      },
    },
    {
      "@type": "Question",
      name: "Do you provide maintenance and support after launch?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, we provide dedicated ongoing support and maintenance packages tailored to keep your website, application, and cloud infrastructure secure, updated, and bug-free.",
      },
    },
    {
      "@type": "Question",
      name: "Do I get full ownership of the source code and assets?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes, 100%. Upon project completion and milestone clearance, complete ownership of the source code, design assets, and intellectual property is transferred directly to you.",
      },
    },
  ],
};

export const revalidate = 1800; // ISR cache for 30 minutes

export default function Home() {
  return (
    <div className="overflow-x-hidden w-full">
      {/* FAQ Schema for Google Rich Snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Core IT Services & Solutions */}
      <ServicesUI />

      {/* 3. About Us & Company Overview */}
      <About />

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
