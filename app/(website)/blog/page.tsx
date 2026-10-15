import CommonBanner from "@/components/about-us/CommonBanner";
import Blogcard from "@/components/Blog/Blogcard";
import { Suspense } from "react";

export default function page() {
  return (
    <div className="bg-white">
      <CommonBanner
        title="Blogs"
        imageUrl="/img/banner.webp"
        height="h-[450px]"
        subtitle="Stay updated with the latest trends, technologies, and insights from the world of digital excellence."
      />
      <Suspense fallback={<div>Loading blogs...</div>}>
        <Blogcard />
      </Suspense>
    </div>
  );
}
