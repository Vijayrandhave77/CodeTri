import HeroSection from "@/components/HeroSection";
import Blog from "@/components/Blog";
import Package from "@/components/Package";
import Testimonial from "@/components/Testimonial";
import About from "@/components/About";
import Counter from "@/components/counter";
import Portfolio from "@/components/portfolio";
import Industries from "@/components/Industries";
import Faq from "@/components/faq";
import Technology2 from "@/components/Technology2";
import ServicesUI from "@/components/Service";
import Cta from "@/components/Cta";
import { Suspense } from "react";
import BlogSkeleton from "@/components/BlogSkeleton";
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
      <HeroSection />
      <ServicesUI />
      <About />
      <Package />
      <Technology2 />
      <Portfolio />
      <Industries />
      <Testimonial />
      <Counter />
      <Suspense fallback={<BlogSkeleton />}>
        <Blog />
      </Suspense>
      <Cta />
    </div>
  );
}
