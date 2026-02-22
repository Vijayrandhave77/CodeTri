import CommonBanner from "@/components/about-us/CommonBanner";
import ContactUs from "@/components/contact/contactus";

export default function page() {
  return (
    <div className="bg-white">
      <CommonBanner
        title="Contact Us"
        imageUrl="/img/banner.jpeg"
        height="h-[450px]"
        subtitle="Have a question or a project in mind? Our expert team at Kodetri Technologies is here to provide strategic IT solutions tailored to your business goals."
      />
      <ContactUs />
    </div>
  );
}
