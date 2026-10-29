import CommonBanner from "@/components/about-us/CommonBanner";
import dbConnect from "@/utils/lib/dbConnect";
import Blog from "@/models/Blog";
import { formatDate } from "@/utils/helpers/dateHelper";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Tag } from "lucide-react";
import { BiCategory } from "react-icons/bi";
import { Metadata, ResolvingMetadata } from "next";

const fetchData = async (slug: string) => {
  try {
    await dbConnect();
    const blog = await Blog.findOne({ slug, deletedAt: null }).lean();
    return blog ? JSON.parse(JSON.stringify(blog)) : null;
  } catch (error) {
    return null;
  }
};

const fetchRecentBlogs = async (slug: string) => {
  try {
    await dbConnect();
    const recent = await Blog.find({ slug: { $ne: slug }, deletedAt: null, type: "blog" })
      .sort({ createdAt: -1 })
      .limit(4)
      .lean();
    return JSON.parse(JSON.stringify(recent));
  } catch (error) {
    return [];
  }
};

export async function generateMetadata(
  props: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const params = await props.params;
  const slug = params.slug;
  const data = await fetchData(slug);

  const title = data?.meta_title || data?.title || "Blog Detail";
  const description = data?.meta_description || "Read our latest blogs and articles on web development, mobile apps, and IT solutions.";
  const image = data?.featured_image ? [data.featured_image] : ["/sublogo.webp"];

  return {
    title: `${title} | Kodetri Technologies`,
    description,
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.kodetri.com/blog/${slug}`,
      type: "article",
      images: image,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image,
    },
  };
}

const BlogDetail = async (props: { params: Promise<{ slug: string }> }) => {
  const params = await props.params;
  const [data, recentBlogs]: any = await Promise.all([
    fetchData(params.slug),
    fetchRecentBlogs(params.slug)
  ]);

  const articleSchema = data ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": data.title,
    "description": data.meta_description || data.title,
    "image": data.featured_image ? [data.featured_image] : ["https://www.kodetri.com/sublogo.webp"],
    "datePublished": data.createdAt,
    "dateModified": data.updatedAt || data.createdAt,
    "author": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "url": "https://www.kodetri.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.kodetri.com/sublogo.webp"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.kodetri.com/blog/${params.slug}`
    }
  } : null;

  return (
    <>
      {articleSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
        />
      )}
      <CommonBanner
        title={"Blog Detail"}
        headingLevel="h2"
        imageUrl={"/img/banner.webp"}
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle="Stay updated with the latest trends, technologies, and insights."
      />

      <section className="bg-[#f6f9f8] py-12 md:py-20">
        <div className="max-w-[1180px] mx-auto px-4 flex flex-col lg:flex-row gap-10">

          <div className="w-full lg:w-[760px]">

            <div className="mb-6 md:mb-8 relative w-full h-[240px] md:h-[420px] overflow-hidden rounded-[14px]">
              <Image
                src={data?.featured_image || "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1400"}
                alt={data?.title || "Blog Image"}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover rounded-[14px]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 text-[13px] md:text-[14px] text-gray-500 mb-4">
              <span className="flex items-center gap-1.5">
                <Calendar size={16} />
                {data?.createdAt ? formatDate(data?.createdAt) : "Recently"}
              </span>

              {data?.category && (
                <span className="flex items-center gap-1.5">
                  <BiCategory size={16} />
                  {data.category}
                </span>
              )}

              {data?.tags && data.tags.length > 0 && (
                <span className="flex items-center gap-1.5 flex-wrap">
                  <Tag size={16} />
                  {data.tags.map((tag: string, index: number) => (
                    <span key={index} className="bg-gray-100 text-gray-700 font-medium px-2.5 py-0.5 rounded-full text-xs">
                      {tag}
                    </span>
                  ))}
                </span>
              )}
            </div>

            <h1 className="text-[26px] md:text-[34px] leading-[36px] md:leading-[44px] text-gray-900 mb-6">
              {data?.title}
            </h1>
            <div
              className="text-[15px] md:text-[16px] leading-[26px] md:leading-[28px] text-gray-600 space-y-6 blog-content"
              dangerouslySetInnerHTML={{ __html: data?.content || "" }}
            />
          </div>

          <aside className="w-full lg:w-[360px] space-y-8">

            <div className="bg-[#f1f6f5] rounded-[24px] p-6 md:p-8 shadow-[0_10px_30px_rgba(0,0,0,0.06)] ring-1 ring-black/5">
              <h4 className="text-[22px] md:text-[26px] text-gray-900 mb-6 md:mb-8">
                Recent Post
              </h4>

              <div className="space-y-8 md:space-y-10">
                {recentBlogs?.length > 0 ? (
                  recentBlogs?.map((recentBlog: any, index: number) => (
                    <div key={index}>
                      <Link href={`/blog/${recentBlog?.slug || ""}`}>
                        <div className="relative w-full h-[160px] md:h-[180px] overflow-hidden rounded-[14px]">
                          <Image
                            src={recentBlog?.featured_image || "/img/Image-not-found.webp"}
                            alt={recentBlog?.title || "Recent post"}
                            fill
                            sizes="(max-width: 1024px) 100vw, 360px"
                            className="object-cover rounded-[14px] transition-transform duration-500 hover:scale-105"
                          />
                        </div>
                      </Link>

                      <div className="flex items-center gap-1.5 text-[13px] md:text-[14px] text-gray-500 mt-3 md:mt-4">
                        <Calendar size={14} />
                        <span>{recentBlog?.createdAt ? formatDate(recentBlog.createdAt) : "Recently"}</span>
                      </div>

                      <Link href={`/blog/${recentBlog?.slug || ""}`}>
                        <h5 className="text-[16px] md:text-[18px] leading-[24px] md:leading-[26px] text-gray-900 mt-3 hover:text-blue-600 transition-colors">
                          {recentBlog?.title}
                        </h5>
                      </Link>

                      {index !== recentBlogs?.length - 1 && (
                        <div className="h-[1px] bg-gray-300/60 mt-6 md:mt-8"></div>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500">No recent posts found.</p>
                )}
              </div>
            </div>

          </aside>
        </div>
      </section>
    </>
  );
};

export default BlogDetail;
