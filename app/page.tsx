import HeroSection from "@/components/HeroSection";
import Blog from "@/components/Blog";
import Package from "@/components/Package";
import Testimonial from "@/components/Testimonial";
import About from "@/components/About";
import Technology from "@/components/Technology";
import Counter from "@/components/counter";
import Portfolio from "@/components/portfolio";
import Faq from "@/components/faq";
import Homeservices from "@/components/Homeservices";
import Cta from "@/components/Cta";
import Technology2 from "@/components/Technology2";
import ServicesUI from "@/components/Service";

export default function Home() {
  return (
    <div>
      <HeroSection />
       <ServicesUI/>
             <About />

      <Package />
     
          <Technology2/>

      <Portfolio />

     
      <Faq />
       <Testimonial />
             <Counter />

      <Blog />
      <Cta/>
    </div>
  );
}
