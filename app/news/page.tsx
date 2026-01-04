

import CommonBanner from "@/components/about-us/CommonBanner";
import Newscard from "@/components/News/Newscard";


export default function page() {
  return (
    <div>
      <CommonBanner 
        title="news" 
        imageUrl="/img/aboutbanner.png" 
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle=" We are dedicated to providing the best service with our professional team."
      />
      <Newscard/>
    </div>
  );
}
