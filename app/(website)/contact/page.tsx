import CommonBanner from "@/components/about-us/CommonBanner";
import ContactUs from "@/components/contact/contactus";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | Get in Touch with Kodetri Technologies",
  description: "Have a project in mind or need IT consulting? Contact Kodetri Technologies today for expert software development and digital solutions.",
  alternates: {
    canonical: "/contact",
  },
};

export default function page() {
  return (
    <div className="bg-white">
      <CommonBanner
        title="Contact Us"
        imageUrl="/img/banner.webp"
        height="h-[450px]"
        subtitle="Have a question or a project in mind? Our expert team at Kodetri Technologies is here to provide strategic IT solutions tailored to your business goals."
      />
      <ContactUs />
    </div>
  );
}
