"use client";
import React, { useEffect, useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, User, Calendar, Clock } from "lucide-react";
import BasicProvider from "@/utils/BasicProvider";
import { useSearchParams } from "next/navigation";
import { formatDate } from "@/utils/helpers/dateHelper";
import Pagination from "@/components/Common/Pagination";

function NewscardContent() {
  const basicProvider: any = BasicProvider();
  const searchParams = useSearchParams();
  const [news, setNews] = useState<any>([]);
  const [pagination, setPagination] = useState({});
  const page = searchParams.get("page") || 1;
  const count = searchParams.get("count") || 6;

  const fetchNews = async () => {
    try {
      const response = await basicProvider.getMethod(
        `/api/blog?page=${page}&count=${count}&type=news`
      );
      setNews(response.data.data);
      setPagination(response.data);
    } catch (error) {
      console.error("Error fetching news:", error);
    }
  };

  useEffect(() => {
    fetchNews();
  }, [page]);

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {news?.map((item: any, index: number) => (
            <div
              key={item._id || index}
              data-aos="fade-up"
              data-aos-delay={index * 150}
              className="group bg-white rounded-[32px] overflow-hidden border border-gray-100 shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_25px_60px_rgba(6,66,104,0.12)] transition-all duration-500 hover:-translate-y-3 flex flex-col h-full"
            >
              <div className="relative h-72 overflow-hidden shrink-0">
                <Image
                  src={item?.featured_image || "/img/Image-not-found.webp"}
                  alt={item?.title || "News Image"}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#064268]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  <span className="bg-[#4DB7FF] text-white text-[10px] font-black uppercase tracking-[0.2em] px-4 py-2 rounded-xl shadow-lg">
                    {item?.tag || "News"}
                  </span>
                </div>
              </div>

              <div className="p-10 flex flex-col flex-grow">
                <div className="flex items-center gap-6 mb-6 text-xs font-bold text-gray-400 uppercase tracking-widest">
                  <div className="flex items-center gap-2 group-hover:text-[#4DB7FF] transition-colors">
                    <Calendar size={14} className="text-[#4DB7FF]" />
                    {item?.createdAt ? formatDate(item.createdAt) : "N/A"}
                  </div>
                  <div className="flex items-center gap-2 group-hover:text-[#4DB7FF] transition-colors">
                    <User size={14} className="text-[#4DB7FF]" />
                    {item?.author || "Admin"}
                  </div>
                </div>

                <h3 className="text-xl font-extrabold text-[#064268] mb-4 leading-tight group-hover:text-[#4DB7FF] transition-colors line-clamp-2">
                  {item?.title}
                </h3>

                <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8 line-clamp-3 flex-grow">
                  {item?.meta_description || item?.sort_description || "Read more to find out about this news."}
                </p>

                <div className="mt-auto pt-4 border-t border-gray-50">
                  <Link
                    href={`/news/${item?.slug}`}
                    className="inline-flex items-center gap-4 text-[#064268] font-black text-xs uppercase tracking-[0.2em] group/link"
                  >
                    <span className="relative">
                      Read Disclosure
                      <div className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#4DB7FF] group-hover/link:w-full transition-all duration-300"></div>
                    </span>
                    <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover/link:bg-[#064268] group-hover/link:text-white transition-all duration-300 shadow-sm">
                      <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {news?.length > 0 && (
          <div data-aos="fade-up" className="mt-12">
            <Pagination data={pagination} />
          </div>
        )}
      </div>
    </section>
  );
}

export default function Newscard() {
  return (
    <Suspense fallback={<div className="min-h-[400px] flex items-center justify-center text-[#064268]">Loading...</div>}>
      <NewscardContent />
    </Suspense>
  );
}
