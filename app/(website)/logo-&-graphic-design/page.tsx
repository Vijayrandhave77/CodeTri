
import CommonBanner from "@/components/about-us/CommonBanner";
import Faq from "@/components/services/faq";
import Logodesigncompany from "@/components/services/logo-and-graphic-design/Logodesigncompany";
import LogoGetInTouch from "@/components/services/logo-and-graphic-design/Logodesigngetintouch";
import LogoDesignPortfolio from "@/components/services/logo-and-graphic-design/logodesignportfolio";
import Logodesignpricing from "@/components/services/logo-and-graphic-design/Logodesignpricing";
import Logodesignservice from "@/components/services/logo-and-graphic-design/Logodesignservice";
import WhyChooseForDesign from "@/components/services/logo-and-graphic-design/Whychoosefordesign";
import Whychooseforlogodesign from "@/components/services/logo-and-graphic-design/Whychooseforlogodesign";


export default function page() {
  return (
    <div>
      <CommonBanner
        title="Logo And Graphic Design"
        imageUrl="/img/banner.webp"
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />

      <Logodesigncompany />
      <WhyChooseForDesign />

      <Logodesignpricing />
      <LogoDesignPortfolio />
      <Whychooseforlogodesign />
      <Logodesignservice />
      <Faq />
      <LogoGetInTouch />

    </div>
  );
}
