import AboutCompany from "@/components/about-us/AboutCompany";
import MissionVission from "@/components/about-us/MissionVission";
import CommonBanner from "@/components/about-us/CommonBanner";
import ServicesSection from "@/components/services/ServicesSection";
import ServiceGrid from "@/components/services/ServiceGrid";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Services | Strategic IT Solutions | Kodetri Technologies",
  description: "Explore our comprehensive range of IT services, including web development, mobile app solutions, and digital transformation strategies tailored for your business.",
  alternates: {
    canonical: "/services",
  },
};


export default function page() {
  return (
    <div className="bg-white min-h-screen">
      {/* Clean White Hero Header */}
      <div className="w-full bg-white pt-16 pb-10 px-6 lg:px-12 text-center border-b border-gray-100/80">
        <span className="inline-block py-1.5 px-4 rounded-full bg-[#1AA1BF]/10 text-[#1AA1BF] text-xs font-bold tracking-widest uppercase mb-3 border border-[#1AA1BF]/20">
          KODETRI SERVICES
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#064268] tracking-tight mb-4">
          Our Services
        </h1>
        <p className="text-gray-500 text-base md:text-lg max-w-2xl mx-auto font-normal">
          We are dedicated to providing scalable, secure, and future-ready digital solutions with our senior engineering team.
        </p>
      </div>
      <ServicesSection />
    </div>
  );
}
