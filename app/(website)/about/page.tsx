import AboutCompany from "@/components/about-us/AboutCompany";
import MissionVission from "@/components/about-us/MissionVission";
import CommonBanner from "@/components/about-us/CommonBanner";
import GetInTouch from "@/components/about-us/GetInTouch";
import TrustedClients from "@/components/about-us/Trustedclient";
import Whatwedo from "@/components/about-us/whatwedo";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | Kodetri Technologies",
  description: "Discover the journey of Kodetri Technologies. Learn about our mission to provide innovative IT solutions and how our team of experts empowers businesses worldwide.",
  alternates: {
    canonical: "/about",
  },
};

export default function page() {
  return (
    <div className="bg-white">
      <CommonBanner
        title="About Us"
        imageUrl="/img/banner.webp"
        height="h-[450px]"
        subtitle="Kodetri Technologies is a premier IT solutions provider dedicated to empowering businesses with innovative technology and strategic digital excellence."
      />

      <AboutCompany />
      <MissionVission />
      <Whatwedo />
      <TrustedClients />
      <GetInTouch />
    </div>
  );
}
