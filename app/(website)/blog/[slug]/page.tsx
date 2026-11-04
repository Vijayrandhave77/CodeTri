import CommonBanner from "@/components/about-us/CommonBanner";
import dbConnect from "@/utils/lib/dbConnect";
import Blog from "@/models/Blog";
import { formatDate } from "@/utils/helpers/dateHelper";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Calendar, Tag, Clock, Share2, ArrowRight, UserCheck } from "lucide-react";
import { BiCategory } from "react-icons/bi";
import { FaLinkedinIn, FaXTwitter, FaWhatsapp } from "react-icons/fa6";
import { Metadata, ResolvingMetadata } from "next";

const cleanText = (html: string) => {
  if (!html) return "";
  return html
    .replace(/<[^>]*>?/gm, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const calculateReadingTime = (content: string) => {
  if (!content) return "3 min read";
  const text = cleanText(content);
  const words = text.split(/\s+/).filter(Boolean).length;
  const minutes = Math.max(1, Math.ceil(words / 220));
  return `${minutes} min read`;
};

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

  if (!data) {
    return {
      title: "Blog Not Found | Kodetri Technologies",
      description: "The requested blog article was not found.",
    };
  }

  const title = data?.meta_title || data?.title;
  const description =
    data?.meta_description ||
    cleanText(data?.content).slice(0, 160) ||
    "Read our latest blogs and articles on web development, mobile apps, and IT solutions.";
  const image = data?.featured_image ? [data.featured_image] : ["/sublogo.webp"];

  return {
    title: `${title} | Kodetri Technologies Indore, India`,
    description,
    keywords: data?.tags || [
      "Web Development",
      "Software Engineering",
      "Kodetri Technologies",
      "Indore Tech Blog",
    ],
    alternates: {
      canonical: `/blog/${slug}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.kodetri.com/blog/${slug}`,
      type: "article",
      publishedTime: data?.createdAt,
      modifiedTime: data?.updatedAt || data?.createdAt,
      siteName: "Kodetri Technologies",
      locale: "en_IN",
      images: image,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: image,
      creator: "@kodetri",
    },
  };
}

const BlogDetail = async (props: { params: Promise<{ slug: string }> }) => {
  const params = await props.params;
  const [data, recentBlogs]: any = await Promise.all([
    fetchData(params.slug),
    fetchRecentBlogs(params.slug),
  ]);

  if (!data) {
    notFound();
  }

  const pageUrl = `https://www.kodetri.com/blog/${params.slug}`;
  const readingTime = calculateReadingTime(data?.content);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": data.title,
    "description": data.meta_description || cleanText(data.content).slice(0, 160),
    "image": data.featured_image ? [data.featured_image] : ["https://www.kodetri.com/sublogo.webp"],
    "datePublished": data.createdAt,
    "dateModified": data.updatedAt || data.createdAt,
    "inLanguage": "en",
    "articleSection": data.category || "Technology",
    "keywords": data.tags?.join(", ") || "technology, software, web development",
    "wordCount": cleanText(data.content).split(/\s+/).filter(Boolean).length,
    "author": {
      "@type": "Organization",
      "name": "Kodetri Technologies Engineering Team",
      "url": "https://www.kodetri.com",
    },
    "publisher": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "url": "https://www.kodetri.com",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.kodetri.com/sublogo.webp",
      },
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Indore",
        "addressLocality": "Indore",
        "addressRegion": "Madhya Pradesh",
        "postalCode": "452001",
        "addressCountry": "IN",
      },
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": pageUrl,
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
        "name": "Blog",
        "item": "https://www.kodetri.com/blog",
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": data.title,
        "item": pageUrl,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <CommonBanner
        title="Engineering Insights"
        headingLevel="h2"
        imageUrl="/img/banner.webp"
        lineColor="border-[#064268]"
        height="h-[400px]"
        subtitle="Explore in-depth technical guides, architecture best practices, and tech innovations."
      />

      <section className="bg-[#f8fafc] py-8 sm:py-12 md:py-20 overflow-x-hidden">
        <div className="max-w-[1180px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row gap-8 lg:gap-10">
          {/* Main Article Container */}
          <div className="w-full lg:w-[760px] min-w-0 max-w-full">
            {/* Featured Image */}
            <div className="mb-6 md:mb-8 relative w-full aspect-video sm:aspect-[16/9] md:h-[420px] md:aspect-auto overflow-hidden rounded-2xl shadow-sm bg-slate-900/5 border border-slate-100 flex items-center justify-center">
              <Image
                src={
                  data?.featured_image ||
                  "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1400"
                }
                alt=""
                fill
                aria-hidden="true"
                className="object-cover blur-md scale-110 opacity-30 select-none pointer-events-none"
              />
              <Image
                src={
                  data?.featured_image ||
                  "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1400"
                }
                alt={data?.title || "Blog Image"}
                fill
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 100vw, 760px"
                className="object-contain sm:object-cover relative z-10 rounded-2xl"
              />
            </div>

            {/* Meta Information Chips */}
            <div className="flex flex-wrap items-center gap-3 text-[13px] md:text-[14px] text-gray-500 mb-5">
              <span className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-2xs font-medium text-gray-700">
                <Calendar size={15} className="text-[#064268]" />
                {data?.createdAt ? formatDate(data?.createdAt) : "Recently"}
              </span>

              <span className="flex items-center gap-1.5 bg-white px-3 py-1 rounded-full border border-gray-200 shadow-2xs font-medium text-gray-700">
                <Clock size={15} className="text-[#064268]" />
                {readingTime}
              </span>

              {data?.category && (
                <span className="flex items-center gap-1.5 bg-[#064268]/5 text-[#064268] px-3 py-1 rounded-full border border-[#064268]/15 font-semibold text-xs">
                  <BiCategory size={15} />
                  {data.category}
                </span>
              )}

              {data?.tags && data.tags.length > 0 && (
                <div className="flex items-center gap-1.5 flex-wrap">
                  <Tag size={15} className="text-gray-400" />
                  {data.tags.map((tag: string, index: number) => (
                    <span
                      key={index}
                      className="bg-gray-100 text-gray-700 font-medium px-2.5 py-0.5 rounded-full text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* H1 Heading */}
            <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#064268] leading-[1.3] tracking-tight mb-5 md:mb-6 break-words">
              {data?.title}
            </h1>

            {/* Article Content */}
            <div
              className="text-[15px] md:text-[16px] leading-[28px] md:leading-[30px] text-gray-700 space-y-6 blog-content bg-white p-4 sm:p-6 md:p-10 rounded-2xl shadow-xs border border-gray-100 min-w-0 max-w-full break-words [overflow-wrap:anywhere]"
              dangerouslySetInnerHTML={{ __html: data?.content || "" }}
            />

            {/* Social Share Bar */}
            <div className="mt-8 p-4 sm:p-5 bg-white rounded-xl border border-gray-100 shadow-2xs flex flex-wrap items-center justify-between gap-4">
              <span className="flex items-center gap-2 text-sm font-bold text-[#064268]">
                <Share2 size={16} /> Share This Article:
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(pageUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#0077b5]/10 text-[#0077b5] flex items-center justify-center hover:bg-[#0077b5] hover:text-white transition-all duration-300"
                  aria-label="Share on LinkedIn"
                >
                  <FaLinkedinIn size={15} />
                </a>
                <a
                  href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(pageUrl)}&text=${encodeURIComponent(data?.title || "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-black/5 text-gray-800 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300"
                  aria-label="Share on X (Twitter)"
                >
                  <FaXTwitter size={14} />
                </a>
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent((data?.title || "") + " " + pageUrl)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full bg-[#25d366]/10 text-[#25d366] flex items-center justify-center hover:bg-[#25d366] hover:text-white transition-all duration-300"
                  aria-label="Share on WhatsApp"
                >
                  <FaWhatsapp size={16} />
                </a>
              </div>
            </div>

            {/* Author E-E-A-T Trust Box */}
            <div className="mt-8 p-5 sm:p-6 bg-white rounded-2xl border border-gray-100 shadow-2xs flex flex-col sm:flex-row items-center sm:items-start gap-4">
              <div className="w-14 h-14 rounded-full bg-[#064268] text-white flex items-center justify-center shrink-0 shadow-md">
                <UserCheck size={26} />
              </div>
              <div className="text-center sm:text-left">
                <h4 className="text-base font-bold text-[#064268]">
                  Written by Kodetri Technologies Engineering Team
                </h4>
                <p className="text-xs text-gray-500 font-medium mb-2">
                  Headquartered in Indore, Madhya Pradesh, India
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Our engineering team specializes in architecting high-performance custom software,
                  Next.js web platforms, and scalable mobile apps for startups and enterprises
                  worldwide.
                </p>
              </div>
            </div>

            {/* Strategic Lead Generation CTA (Indore + Global Link Equity) */}
            <div className="mt-8 p-5 sm:p-8 rounded-2xl bg-gradient-to-br from-[#064268] to-[#04263c] text-white shadow-xl relative overflow-hidden">
              <div className="relative z-10 max-w-xl">
                <span className="text-xs font-bold tracking-wider uppercase text-[#64bcd0] bg-white/10 px-3 py-1 rounded-full">
                  Partner With Us
                </span>
                <h3 className="text-xl md:text-2xl font-black mt-3 mb-2 leading-snug">
                  Looking to Build a High-Performance Web or Mobile App?
                </h3>
                <p className="text-sm text-gray-200 leading-relaxed mb-6">
                  Transform your business idea into market-leading software. Kodetri Technologies is
                  your trusted development partner in Indore and globally.
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href="/website-development-company-in-indore"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#064268] font-bold text-sm shadow-md hover:bg-gray-100 transition-colors"
                  >
                    <span>Web Development in Indore</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/10 text-white font-semibold text-sm border border-white/20 hover:bg-white/20 transition-colors"
                  >
                    <span>Get a Free Quote</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="w-full lg:w-[360px] min-w-0 shrink-0 space-y-8">
            <div className="bg-white rounded-[20px] p-5 sm:p-6 md:p-8 shadow-2xs border border-gray-100">
              <h4 className="text-xl font-bold text-[#064268] mb-6 border-b border-gray-100 pb-3 flex items-center gap-2">
                <span>Recent Posts</span>
              </h4>

              <div className="space-y-6">
                {recentBlogs?.length > 0 ? (
                  recentBlogs.map((recentBlog: any, index: number) => (
                    <div key={index} className="group">
                      <Link href={`/blog/${recentBlog?.slug || ""}`}>
                        <div className="relative aspect-video sm:h-[160px] sm:aspect-auto w-full overflow-hidden rounded-[14px] bg-slate-100 flex items-center justify-center">
                          <Image
                            src={recentBlog?.featured_image || "/img/Image-not-found.webp"}
                            alt=""
                            fill
                            aria-hidden="true"
                            className="object-cover blur-md scale-125 opacity-30 select-none pointer-events-none"
                          />
                          <Image
                            src={recentBlog?.featured_image || "/img/Image-not-found.webp"}
                            alt={recentBlog?.title || "Recent post"}
                            fill
                            sizes="(max-width: 1024px) 100vw, 360px"
                            className="object-contain sm:object-cover relative z-10 rounded-[14px] transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                      </Link>

                      <div className="flex items-center gap-1.5 text-[12px] text-gray-400 mt-3 font-medium">
                        <Calendar size={13} className="text-[#064268]" />
                        <span>
                          {recentBlog?.createdAt ? formatDate(recentBlog.createdAt) : "Recently"}
                        </span>
                      </div>

                      <Link href={`/blog/${recentBlog?.slug || ""}`}>
                        <h5 className="text-[15px] font-bold leading-[22px] text-gray-900 mt-1.5 group-hover:text-[#064268] transition-colors line-clamp-2">
                          {recentBlog?.title}
                        </h5>
                      </Link>

                      {index !== recentBlogs.length - 1 && (
                        <div className="h-[1px] bg-gray-100 mt-5"></div>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-sm">No recent posts found.</p>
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
