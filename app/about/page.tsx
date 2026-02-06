import HeroSection from "@/components/HeroSection";
import Blog from "@/components/Blog";
import Service from "@/components/Service";
import Package from "@/components/Package";
import Testimonial from "@/components/Testimonial";
import AboutCompany from "@/components/about-us/AboutCompany";
import MissionVission from "@/components/about-us/MissionVission";
import CommonBanner from "@/components/about-us/CommonBanner";
import ServicesSection from "@/components/services/ServicesSection";
import GetInTouch from "@/components/about-us/GetInTouch";
import TrustedClients from "@/components/about-us/Trustedclient";
import Whatwedo from "@/components/about-us/whatwedo";

export default function page() {
  return (
    <div>
      <CommonBanner
        title="About Us"
        imageUrl="/img/banner.jpeg"
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle="Kodetri Technologies is a trusted IT company delivering innovative web development, mobile app, and digital solutions that help businesses grow and succeed."
      />

      <AboutCompany />
      <MissionVission />
      <TrustedClients/>
       <Whatwedo/>
      <GetInTouch />
    </div>
  );
}
