import CommonBanner from "@/components/about-us/CommonBanner";
import Newscard from "@/components/News/Newscard";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Latest News & Technology Updates | Kodetri Technologies",
  description: "Stay updated with the latest technological breakthroughs, industry trends, and strategic insights from the world of Kodetri Technologies.",
  alternates: {
    canonical: "/news",
  },
  openGraph: {
    title: "Latest News | Kodetri Technologies",
    description: "Stay updated with the latest technological breakthroughs, industry trends, and strategic insights from the world of Kodetri Technologies.",
    url: "https://www.kodetri.com/news",
  },
};

export default function page() {
  return (
    <div className="bg-white">
      <CommonBanner
        title="Latest News"
        imageUrl="/img/banner.webp"
        height="h-[450px]"
        subtitle="Stay updated with the latest technological breakthroughs, industry trends, and strategic insights from the world of Kodetri Technologies."
      />
      <Newscard />
    </div>
  );
}
