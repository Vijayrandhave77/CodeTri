import CommonBanner from "@/components/about-us/CommonBanner";
import Newscard from "@/components/News/Newscard";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import dbConnect from "@/utils/lib/dbConnect";
import Blog from "@/models/Blog";

const baseMetadata: Metadata = {
  title: "Latest News & Announcements",
  description:
    "Stay updated with official news, technology announcements, company milestones, and strategic developments from Kodetri Technologies.",
  keywords: [
    "Kodetri Technologies News",
    "IT Company News Indore",
    "Software Industry Updates India",
    "Kodetri Press Releases",
    "Tech Company Announcements Indore",
  ],
  alternates: {
    canonical: "/news",
  },
  openGraph: {
    title: "Latest News & Announcements | Kodetri Technologies",
    description:
      "Stay updated with technological breakthroughs, company milestones, and official press releases from Kodetri Technologies.",
    url: "https://www.kodetri.com/news",
    siteName: "Kodetri Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/sublogo.webp",
        width: 1200,
        height: 630,
        alt: "Kodetri Technologies News",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Latest News & Announcements | Kodetri Technologies",
    description:
      "Official press releases, technology updates, and company news from Kodetri Technologies.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};

type PageProps = { searchParams: Promise<{ page?: string }> };

const getPageNumber = async (searchParams: PageProps["searchParams"]) => {
  const page = Number((await searchParams).page);
  return Number.isInteger(page) && page > 0 ? page : 1;
};

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const page = await getPageNumber(searchParams);
  if (page === 1) return baseMetadata;
  return {
    ...baseMetadata,
    title: `Latest News & Announcements - Page ${page}`,
    alternates: { canonical: `/news?page=${page}` },
  };
}

const fetchInitialNews = async (page: number) => {
  try {
    await dbConnect();
    const query = { deletedAt: null, type: "news", status: { $ne: "draft" } };
    const options = {
      page,
      limit: 6,
      sort: { createdAt: -1 },
      customLabels: { docs: "data", totalDocs: "totalData" },
    };
    const news = await (Blog as any).paginate(query, options);
    return JSON.parse(JSON.stringify(news));
  } catch (error) {
    console.error("Initial news fetch error:", error);
    return null;
  }
};

export default async function Page({ searchParams }: PageProps) {
  const page = await getPageNumber(searchParams);
  const initialData = await fetchInitialNews(page);
  if (initialData && page > 1 && page > initialData.totalPages) notFound();
  const initialNews = initialData?.data || [];
  const initialPagination = initialData || {};

  const newsListSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Kodetri Technologies News & Press Releases",
    "description":
      "Official company news, technological breakthroughs, and press announcements from Kodetri Technologies.",
    "url": "https://www.kodetri.com/news",
    "publisher": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "url": "https://www.kodetri.com",
      "logo": "https://www.kodetri.com/sublogo.webp",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Indore",
        "addressLocality": "Indore",
        "addressRegion": "Madhya Pradesh",
        "postalCode": "452001",
        "addressCountry": "IN",
      },
    },
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": initialNews.map((n: any, index: number) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "NewsArticle",
          "headline": n.title,
          "description": n.meta_description || n.title,
          "url": `https://www.kodetri.com/news/${n.slug}`,
          "datePublished": n.createdAt,
          "image": n.featured_image || "https://www.kodetri.com/sublogo.webp",
        },
      })),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.kodetri.com",
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "News",
        "item": "https://www.kodetri.com/news",
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(newsListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <CommonBanner
        title="Latest News & Updates"
        imageUrl="/img/banner.webp"
        lineColor="border-[#064268]"
        subtitle="Stay updated with technological breakthroughs, company milestones, and strategic announcements from Kodetri Technologies."
      />

      <Newscard news={initialNews} pagination={initialPagination} />
    </div>
  );
}
