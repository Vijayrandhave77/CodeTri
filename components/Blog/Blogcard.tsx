"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Calendar } from "lucide-react";
import Link from "next/link";
import Pagination from "@/components/Common/Pagination";
import BasicProvider from "@/utils/BasicProvider";
import { useSearchParams } from "next/navigation";
import { formatDate } from "@/utils/helpers/dateHelper";
import { BiCategory } from "react-icons/bi";

const cleanText = (html: string) => {
  if (!html) return "";
  return html
    .replace(/<[^>]*>?/gm, " ")
    .replace(/\s+/g, " ")
    .trim();
};

const BlogCardSkeleton = () => (
  <article className="bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(6,66,104,0.05)] border border-slate-200/80 flex flex-col h-full animate-pulse">
    <div className="relative aspect-video w-full bg-slate-200" />
    <div className="p-6 sm:p-7 flex flex-col flex-grow">
      <div className="h-3.5 w-24 bg-slate-200 rounded-md mb-3" />
      <div className="h-6 w-full bg-slate-200 rounded-md mb-2" />
      <div className="h-6 w-3/4 bg-slate-200 rounded-md mb-4" />
      <div className="space-y-2 mb-6 flex-grow">
        <div className="h-3.5 w-full bg-slate-100 rounded-md" />
        <div className="h-3.5 w-full bg-slate-100 rounded-md" />
        <div className="h-3.5 w-2/3 bg-slate-100 rounded-md" />
      </div>
      <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
        <div className="h-4 w-20 bg-slate-200 rounded-md" />
        <div className="h-7 w-7 bg-slate-200 rounded-full" />
      </div>
    </div>
  </article>
);

const Blogcard = () => {
  const basicProvider: any = BasicProvider();
  const searchParams = useSearchParams();
  const [blog, setBlog] = useState<any>([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);
  const page = searchParams.get("page") || 1;
  const count = searchParams.get("count") || 6;

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const response = await basicProvider.getMethod(
        `/api/blog?page=${page}&count=${count}&type=blog`,
      );
      setBlog(response.data.data);
      setPagination(response.data);
    } catch (error) {
      console.error("Error fetching blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, [page]);

  return (
    <section className="py-20 lg:py-28 bg-[#F8FAFC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14 sm:mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#64bcd0]/40 shadow-xs text-[#064268] text-xs sm:text-sm font-semibold tracking-wide mb-4">
            <span className="text-sm text-[#64bcd0]">★</span>
            <span>Insights & Articles</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-[#064268] tracking-tight leading-[1.2]">
            Latest From Our <span className="text-[#64bcd0]">Journal</span>
          </h2>

          <div className="mt-4 mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-[#064268] to-[#64bcd0]" />

          <p className="text-slate-600 mt-4 text-base sm:text-lg font-medium leading-relaxed">
            Explore expert insights, development guides, and technology trends from the team at Kodetri Technologies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <BlogCardSkeleton key={idx} />
              ))
            : blog?.map((item: any, index: any) => (
                <article
                  key={item?._id || index}
                  className="group bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(6,66,104,0.05)] border border-slate-200/80 hover:shadow-[0_16px_36px_rgba(6,66,104,0.12)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full"
                  data-aos="fade-up"
                  data-aos-delay={(index % 3) * 100}
                >
                  {/* Featured Image - 100% uncropped with ambient background */}
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-100 flex items-center justify-center">
                    {/* Ambient blurred backdrop to seamlessly fill any aspect-ratio delta */}
                    <Image
                      src={item?.featured_image || "/img/Image-not-found.webp"}
                      alt=""
                      fill
                      aria-hidden="true"
                      className="object-cover blur-lg scale-125 opacity-40 select-none pointer-events-none"
                    />

                    {/* Full uncropped image */}
                    <Image
                      src={item?.featured_image || "/img/Image-not-found.webp"}
                      alt={item?.title || "Blog Image"}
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
                        {item?.category || "Technology"}
                      </span>

                      <div className="flex items-center gap-1.5 text-slate-400 font-medium text-xs">
                        <Calendar size={13} className="text-[#64bcd0]" />
                        <span>{formatDate(item?.createdAt)}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <Link href={`/blog/${item?.slug}`} className="block mb-3">
                      <h3 className="text-xl sm:text-[22px] font-bold text-[#064268] leading-snug line-clamp-2 group-hover:text-[#64bcd0] transition-colors">
                        {item?.title}
                      </h3>
                    </Link>

                    {/* Clean Excerpt */}
                    <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-6 font-normal">
                      {item?.meta_description || item?.sort_description || cleanText(item?.content)}
                    </p>

                    {/* Read More Button */}
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href={`/blog/${item?.slug}`}
                        className="inline-flex items-center gap-2 text-[#064268] font-bold text-sm tracking-wide group/link hover:text-[#64bcd0] transition-colors"
                      >
                        <span>Read More</span>
                        <span className="w-7 h-7 rounded-full bg-[#064268]/5 flex items-center justify-center text-[#064268] group-hover/link:bg-[#064268] group-hover/link:text-white transition-all duration-300 group-hover/link:translate-x-1">
                          <ArrowRight size={14} />
                        </span>
                      </Link>
                    </div>
                  </div>

                  {/* Bottom Gradient Line on Hover */}
                  <div className="h-1 w-full bg-gradient-to-r from-[#064268] to-[#64bcd0] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </article>
              ))}
        </div>

        {blog?.length > 0 && (
          <div data-aos="fade-up" className="mt-12">
            <Pagination data={pagination} />
          </div>
        )}
      </div>
    </section>
  );
};

export default Blogcard;
