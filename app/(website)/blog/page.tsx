import CommonBanner from "@/components/about-us/CommonBanner";
import Blogcard from "@/components/Blog/Blogcard";
import { Suspense } from "react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog & Insights | Tech Trends & Engineering | Kodetri",
  description: "Explore expert insights, web development tutorials, mobile architecture guides, and emerging tech trends from Kodetri Technologies.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Blog & Insights | Kodetri Technologies",
    description: "Explore expert insights, web development tutorials, mobile architecture guides, and emerging tech trends from Kodetri Technologies.",
    url: "https://www.kodetri.com/blog",
  },
};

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
