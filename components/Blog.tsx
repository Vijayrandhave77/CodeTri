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
    const query: any = { deletedAt: null, type: "blog" };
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
    <section className="py-20 lg:py-28 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div data-aos="fade-up" className="text-center max-w-3xl mx-auto mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#64bcd0]/40 shadow-xs text-[#064268] text-xs sm:text-sm font-semibold tracking-wide mb-4">
            <span className="text-sm text-[#64bcd0]">★</span>
            <span>Our Latest Insights</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#064268] tracking-tight leading-[1.2]">
            Stay Updated With{" "}
            <span className="text-[#64bcd0]">Our Latest Blogs</span>
          </h2>

          <div className="mt-4 mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-[#064268] to-[#64bcd0]" />

          <p className="text-slate-600 mt-4 text-base sm:text-lg font-medium leading-relaxed">
            Explore expert insights, development guides, and the latest technology trends from the team at Kodetri Technologies.
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog: any, index: any) => (
            <article
              key={blog?._id || index}
              className="group bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(6,66,104,0.05)] border border-slate-200/80 hover:shadow-[0_16px_36px_rgba(6,66,104,0.12)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full"
              data-aos="fade-up"
              data-aos-delay={index * 150}
            >
              {/* Featured Image - 100% uncropped with ambient background */}
              <div className="relative aspect-video w-full overflow-hidden bg-slate-100 flex items-center justify-center">
                {/* Ambient blurred backdrop to seamlessly fill any aspect-ratio delta */}
                <Image
                  src={blog?.featured_image || "/img/Image-not-found.webp"}
                  alt=""
                  fill
                  aria-hidden="true"
                  className="object-cover blur-lg scale-125 opacity-40 select-none pointer-events-none"
                />

                {/* Full uncropped image */}
                <Image
                  src={blog?.featured_image || "/img/Image-not-found.webp"}
                  alt={blog?.title || "Blog Image"}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-contain object-center relative z-10 transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex flex-col flex-grow">
                {/* Category & Date Row */}
                <div className="flex items-center justify-between gap-3 mb-3.5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#064268]/5 text-[#064268] font-bold text-xs border border-[#064268]/10">
                    <BiCategory size={12} className="text-[#64bcd0]" />
                    {blog?.category || "Technology"}
                  </span>

                  <div className="flex items-center gap-1.5 text-slate-400 font-medium text-xs">
                    <Calendar size={13} className="text-[#64bcd0]" />
                    <span>{formatDate(blog?.createdAt)}</span>
                  </div>
                </div>

                {/* Title */}
                <Link href={`/blog/${blog?.slug}`} className="block mb-3">
                  <h3 className="text-xl sm:text-[22px] font-bold text-[#064268] leading-snug line-clamp-2 group-hover:text-[#64bcd0] transition-colors">
                    {blog?.title}
                  </h3>
                </Link>

                {/* Clean Excerpt (No raw HTML tags) */}
                <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-6 font-normal">
                  {blog?.meta_description || cleanText(blog?.content)}
                </p>

                {/* Read More Button */}
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                  <Link
                    href={`/blog/${blog?.slug}`}
                    className="inline-flex items-center gap-2 text-[#064268] font-bold text-sm tracking-wide group/link hover:text-[#64bcd0] transition-colors"
                  >
                    <span>Read More</span>
                    <span className="w-7 h-7 rounded-full bg-[#064268]/5 flex items-center justify-center text-[#064268] group-hover/link:bg-[#064268] group-hover/link:text-white transition-all duration-300 group-hover/link:translate-x-1">
                      <ArrowRight size={14} />
                    </span>
                  </Link>
                </div>
              </div>

              {/* Bottom Gradient Line on Hover (expands from left) */}
              <div className="h-1 w-full bg-gradient-to-r from-[#064268] to-[#64bcd0] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
