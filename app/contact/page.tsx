
import CommonBanner from "@/components/about-us/CommonBanner";
import ServicesSection from "@/components/services/ServicesSection";
import ServiceGrid from "@/components/services/ServiceGrid";
import ContactForm from "@/components/ContactForm";

export default function page() {
  return (
    <div>
      <CommonBanner 
        title="About Us" 
        imageUrl="/img/aboutbanner.png" 
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
      <ContactForm />
    </div>
  );
}
