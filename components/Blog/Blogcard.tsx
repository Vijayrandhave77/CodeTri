"use client";
import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Calendar, User, Tag } from "lucide-react";
import Link from "next/link";
import Pagination from "@/components/Common/Pagination";
import BasicProvider from "@/utils/BasicProvider";
import { useSearchParams } from "next/navigation";
import { formatDate } from "@/utils/helpers/dateHelper";
import { BiCategory } from "react-icons/bi";

const BlogCardSkeleton = () => (
  <article className="bg-white rounded-[2rem] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.04)] border border-gray-100 flex flex-col h-full animate-pulse">
    <div className="relative aspect-[16/10] shimmer"></div>
    <div className="p-8 flex flex-col flex-grow">
      <div className="h-4 w-32 shimmer rounded-md mb-6"></div>
      <div className="h-8 w-full shimmer rounded-md mb-4"></div>
      <div className="h-8 w-4/5 shimmer rounded-md mb-8"></div>
      <div className="space-y-3 mb-8 flex-grow">
        <div className="h-4 w-full shimmer rounded-md"></div>
        <div className="h-4 w-full shimmer rounded-md"></div>
        <div className="h-4 w-2/3 shimmer rounded-md"></div>
      </div>
      <div className="pt-6 border-t border-gray-50 flex items-center justify-between">
        <div className="h-5 w-32 shimmer rounded-md"></div>
        <div className="h-8 w-8 shimmer rounded-full"></div>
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
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#4DB7FF]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            INSIGHTS & NEWS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Latest From Our <span className="text-[#4DB7FF]">Journal</span>
          </h2>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {loading
            ? Array.from({ length: 6 }).map((_, idx) => (
                <BlogCardSkeleton key={idx} />
              ))
            : blog?.map((blog: any, index: any) => (
                <article
                  key={index}
                  className="group bg-white rounded-[2rem] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_30px_70px_rgba(6,66,104,0.12)] transition-all duration-500 hover:-translate-y-3 flex flex-col h-full"
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={blog?.featured_image || "/img/Image-not-found.webp"}
                      alt={blog?.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#064268]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                    <div className="absolute top-6 left-6 z-20">
                      <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-xl text-[#064268] text-xs font-bold shadow-lg group-hover:bg-[#4DB7FF] group-hover:text-white transition-colors duration-300">
                        <BiCategory size={12} />
                        {blog?.category}
                      </span>
                    </div>
                  </div>

                  <div className="p-8 flex flex-col flex-grow">
                    <div className="flex items-center gap-5 text-gray-400 text-xs font-bold tracking-widest uppercase mb-4">
                      <span className="flex items-center gap-1.5 group-hover:text-[#4DB7FF] transition-colors">
                        <Calendar size={14} />
                        {formatDate(blog?.createdAt)}
                      </span>
                    </div>
                    <Link href={`/blog/${blog?.slug}`}>
                      <h3 className="text-2xl font-bold text-[#064268] leading-tight mb-6 group-hover:text-[#4DB7FF] transition-colors duration-300">
                        {blog?.title}
                      </h3>
                    </Link>

                    <div
                      className="text-[15px] md:text-[16px] leading-[26px] md:leading-[28px] text-gray-600 blog-content line-clamp-3"
                      dangerouslySetInnerHTML={{ __html: blog?.content || "" }}
                    />

                    <div className="mt-auto pt-6 border-t border-gray-50">
                      <Link
                        href={`/blog/${blog?.slug}`}
                        className="inline-flex items-center gap-3 text-[#064268] font-bold text-sm tracking-widest uppercase group/link"
                      >
                        Read Narrative
                        <span className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover/link:bg-[#064268] group-hover/link:text-white transition-all duration-300 translate-x-0 group-hover/link:translate-x-1">
                          <ArrowRight size={16} />
                        </span>
                      </Link>
                    </div>
                  </div>

                  <div className="h-1.5 w-full bg-gradient-to-r from-[#064268] to-[#4DB7FF] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </article>
              ))}
        </div>

        <div data-aos="fade-up">
          <Pagination data={pagination} />
        </div>
      </div>
    </section>
  );
};

export default Blogcard;
