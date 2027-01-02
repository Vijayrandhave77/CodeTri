import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { formatDate } from "@/utils/helpers/dateHelper";
import Pagination from "@/components/Common/Pagination";
import { BiCategory } from "react-icons/bi";

const cleanText = (html: string) => {
  if (!html) return "";
  return html
    .replace(/<[^>]*>?/gm, " ")
    .replace(/\s+/g, " ")
    .trim();
};

interface NewscardProps {
  news: any[];
  pagination: any;
}

export default function Newscard({ news, pagination }: NewscardProps) {
  return (
    <section className="py-12 md:py-16 bg-[#F8FAFC] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.map((item: any, index: number) => (
                <article
                  key={item._id || index}
                  data-aos="fade-up"
                  data-aos-delay={(index % 3) * 100}
                  className="group bg-white rounded-xl overflow-hidden shadow-[0_4px_20px_rgba(6,66,104,0.05)] border border-slate-200/80 hover:shadow-[0_16px_36px_rgba(6,66,104,0.12)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col h-full"
                >
                  {/* Featured Image - uncropped with ambient background */}
                  <div className="relative aspect-video w-full overflow-hidden bg-slate-100 flex items-center justify-center">
                    <Image
                      src={item?.featured_image || "/img/Image-not-found.webp"}
                      alt=""
                      fill
                      aria-hidden="true"
                      className="object-cover blur-lg scale-125 opacity-40 select-none pointer-events-none"
                    />

                    <Image
                      src={item?.featured_image || "/img/Image-not-found.webp"}
                      alt={item?.title || "News Image"}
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
                        {item?.category || "News"}
                      </span>

                      <div className="flex items-center gap-1.5 text-slate-400 font-medium text-xs">
                        <Calendar size={13} className="text-[#64bcd0]" />
                        <span>{item?.createdAt ? formatDate(item.createdAt) : "Recently"}</span>
                      </div>
                    </div>

                    {/* Title */}
                    <Link href={`/news/${item?.slug}`} className="block mb-3">
                      <h2 className="text-xl sm:text-[22px] font-bold text-[#064268] leading-snug line-clamp-2 group-hover:text-[#64bcd0] transition-colors">
                        {item?.title}
                      </h2>
                    </Link>

                    {/* Clean Excerpt */}
                    <p className="text-slate-600 text-sm leading-relaxed line-clamp-3 mb-6 font-normal">
                      {item?.meta_description || item?.sort_description || cleanText(item?.content)}
                    </p>

                    {/* Read More Button */}
                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href={`/news/${item?.slug}`}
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
                  <div className="h-1 w-full bg-[#064268] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </article>
              ))}
        </div>

        {news.length > 0 && pagination?.totalPages > 1 && (
          <div data-aos="fade-up" className="mt-12">
            <Pagination data={pagination} />
          </div>
        )}
      </div>
    </section>
  );
}
