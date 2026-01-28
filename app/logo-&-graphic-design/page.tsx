
import CommonBanner from "@/components/about-us/CommonBanner";
import Faq from "@/components/services/faq";
import LogoDesignPortfolio from "@/components/services/logo-and-graphic-design/logodesignportfolio";
import Logodesignpricing from "@/components/services/logo-and-graphic-design/Logodesignpricing";
import WhyChooseForDesign from "@/components/services/logo-and-graphic-design/Whychoosefordesign";


export default function page() {
  return (
    <div>
      <CommonBanner 
        title="Logo And Graphic Design" 
        imageUrl="/img/banner.jpeg" 
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
  
     <WhyChooseForDesign/>

      <Logodesignpricing/>
      {/* <LogoDesignPortfolio/> */}
      
      <Faq />
    
    </div>
  );
}
