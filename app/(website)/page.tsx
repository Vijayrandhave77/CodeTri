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

export const dynamic = "force-dynamic";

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
