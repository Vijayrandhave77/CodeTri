import dbConnect from "@/utils/lib/dbConnect";
import BlogModel from "@/models/Blog";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { formatDate } from "@/utils/helpers/dateHelper";
import { BiCategory } from "react-icons/bi";

const fetchData = async () => {
  try {
    await dbConnect();
    const query: any = { deletedAt: null, type: "blog", status: { $ne: "draft" } };
    let blogs = await BlogModel.find({ ...query, isFeatured: true })
      .sort({ createdAt: -1 })
      .limit(3)
      .lean();
    if (!blogs || blogs.length === 0) {
      blogs = await BlogModel.find(query)
        .sort({ createdAt: -1 })
        .limit(3)
        .lean();
    }
    return JSON.parse(JSON.stringify(blogs));
  } catch (error) {
    return [];
  }
};
const cleanText = (html: string) => {
  if (!html) return "";
  return html
    .replace(/<[^>]*>?/gm, " ")
    .replace(/\s+/g, " ")
    .trim();
};

export default async function Blog() {
  const blogs = (await fetchData()) || [];

  return (
    <section className="py-14 lg:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div data-aos="fade-up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="text-left">
            <div className="flex items-center gap-2.5 mb-2.5">
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
              <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                TECH INSIGHTS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0B2545] tracking-tight leading-tight">
              Latest Stories &amp;{" "}
              <span className="text-[#00A8CC]">Engineering Guides.</span>
            </h2>
            <p className="text-[#5A6E85] mt-2.5 text-sm sm:text-base leading-relaxed max-w-xl">
              Stay ahead with our latest articles, development architectures, and tech trends.
            </p>
          </div>

          <Link
            href="/blog"
            className="self-start sm:self-auto inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm text-white bg-[#0B2545] hover:bg-[#071D37] transition-all duration-200 shadow-sm hover:shadow shrink-0 group"
          >
            <span>View All Blogs</span>
            <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform duration-200" />
          </Link>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog: any, index: any) => (
            <article
              key={blog?._id || index}
              className="group bg-[#FAFCFE] rounded-2xl overflow-hidden shadow-[0_4px_20px_rgba(11,37,69,0.03)] border border-[#E5E9F0] hover:border-[#00A8CC]/40 hover:shadow-[0_16px_36px_rgba(11,37,69,0.09)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              {/* Featured Image - 100% uncropped with ambient background */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-100 flex items-center justify-center">
                <Image
                  src={blog?.featured_image || "/img/Image-not-found.webp"}
                  alt={blog?.title || "Blog Image"}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-contain object-center relative z-10 transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-grow bg-white">
                {/* Category & Date Row */}
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E5F5FB] text-[#00A8CC] font-bold text-xs">
                    <BiCategory size={12} className="text-[#00A8CC]" />
                    {blog?.category || "Technology"}
                  </span>

                  <div className="flex items-center gap-1.5 text-[#64748B] font-medium text-xs">
                    <Calendar size={13} className="text-[#00A8CC]" />
                    <span>{formatDate(blog?.createdAt)}</span>
                  </div>
                </div>

                {/* Title */}
                <Link href={`/blog/${blog?.slug}`} className="block mb-2.5">
                  <h3 className="text-lg sm:text-xl font-bold text-[#0B2545] leading-snug line-clamp-2 group-hover:text-[#00A8CC] transition-colors">
                    {blog?.title}
                  </h3>
                </Link>

                {/* Clean Excerpt */}
                <p className="text-[#5A6E85] text-xs sm:text-[13.5px] leading-relaxed line-clamp-3 mb-6 font-normal">
                  {blog?.meta_description || cleanText(blog?.content)}
                </p>

                {/* Read More Button */}
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/blog/${blog?.slug}`}
                    className="inline-flex items-center gap-2 text-[#0B2545] font-bold text-xs sm:text-sm tracking-wide group/link hover:text-[#00A8CC] transition-colors"
                  >
                    <span>Read Article</span>
                    <span className="w-7 h-7 rounded-full bg-[#E5F5FB] flex items-center justify-center text-[#00A8CC] group-hover/link:bg-[#00A8CC] group-hover/link:text-white transition-all duration-300 group-hover/link:translate-x-1">
                      <ArrowRight size={14} />
                    </span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
