import CommonBanner from "@/components/about-us/CommonBanner";
import Blogcard from "@/components/Blog/Blogcard";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import dbConnect from "@/utils/lib/dbConnect";
import Blog from "@/models/Blog";

const baseMetadata: Metadata = {
  title: "Engineering Blog & Tech Insights",
  description:
    "Explore in-depth software engineering guides, web development tutorials, mobile architecture trends, and IT industry insights from Kodetri Technologies.",
  keywords: [
    "Kodetri Blog",
    "Tech Trends 2026",
    "Web Development Insights Indore",
    "Mobile App Architecture",
    "Software Engineering India",
    "Full Stack Development Tutorials",
    "Custom Software Company Indore Blog",
  ],
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    title: "Engineering Blog & Tech Insights | Kodetri Technologies",
    description:
      "Explore expert software engineering guides, web design tutorials, and emerging technology trends from the Kodetri team.",
    url: "https://www.kodetri.com/blog",
    siteName: "Kodetri Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/sublogo.webp",
        width: 1200,
        height: 630,
        alt: "Kodetri Technologies Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering Blog & Tech Insights | Kodetri Technologies",
    description:
      "Explore software engineering guides, web development tutorials, and tech insights.",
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
    title: `Engineering Blog & Tech Insights - Page ${page}`,
    alternates: { canonical: `/blog?page=${page}` },
  };
}

const fetchInitialBlogs = async (page: number) => {
  try {
    await dbConnect();
    const query = { deletedAt: null, type: "blog", status: { $ne: "draft" } };
    const options = {
      page,
      limit: 6,
      sort: { createdAt: -1 },
      customLabels: { docs: "data", totalDocs: "totalData" },
    };
    const blogs = await (Blog as any).paginate(query, options);
    return JSON.parse(JSON.stringify(blogs));
  } catch (error) {
    console.error("Initial blog fetch error:", error);
    return null;
  }
};

export default async function Page({ searchParams }: PageProps) {
  const page = await getPageNumber(searchParams);
  const initialData = await fetchInitialBlogs(page);
  if (initialData && page > 1 && page > initialData.totalPages) notFound();
  const initialBlogs = initialData?.data || [];
  const initialPagination = initialData || {};

  const blogListSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    "name": "Kodetri Technologies Engineering Blog",
    "description":
      "Technology insights, software architecture, web development guides, and tech industry updates.",
    "url": "https://www.kodetri.com/blog",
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
    "blogPost": initialBlogs.map((b: any) => ({
      "@type": "BlogPosting",
      "headline": b.title,
      "description": b.meta_description || b.title,
      "url": `https://www.kodetri.com/blog/${b.slug}`,
      "datePublished": b.createdAt,
      "image": b.featured_image || "https://www.kodetri.com/sublogo.webp",
    })),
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
        "name": "Blog",
        "item": "https://www.kodetri.com/blog",
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <CommonBanner
        title="Our Blogs & Insights"
        imageUrl="/img/banner.webp"
        lineColor="border-[#064268]"
        subtitle="Stay updated with the latest trends, software technologies, and insights from the team at Kodetri Technologies."
      />

      <Blogcard blogs={initialBlogs} pagination={initialPagination} />
    </div>
  );
}
