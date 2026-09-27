import { serviceProvider } from "@/utils/serviceProvider";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";
import { formatDate } from "@/utils/helpers/dateHelper";
import { BiCategory } from "react-icons/bi";

const fetchData = async () => {
  try {
    const serverProvider = await serviceProvider();
    const response = await serverProvider.getMethod(
      `/api/blog?page=1&count=3&type=blog&featured=true`,
    );
    return response?.data?.data || [];
  } catch (error) {
    return [];
  }
};
export default async function Blog() {
  const blogs = (await fetchData()) || [];

  return (
    <section className="p-5 pb-10">
      <div data-aos="fade-up" className="package-heading text-center mb-16">
        <h2 className="package-title-heading">
          {" "}
          Stay Updated With Our Latest Blogs
        </h2>
        <p className="package-desc-heading">
          Explore expert insights, development guides, and the latest technology
          trends from the team at Kodetri Technologies.
        </p>
        <span className="package-heading-line"></span>
      </div>

      <div className="grid md:grid-cols-3 gap-10">
        {blogs.map((blog: any, index: any) => (
          <article
            key={index}
            className="group bg-white rounded-[2rem] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_30px_70px_rgba(6,66,104,0.12)] transition-all duration-500 hover:-translate-y-3 flex flex-col h-full"
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={blog?.featured_image || "/img/Image-not-found.webp"}
                alt={blog?.title || "Blog Image"}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#064268]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="absolute top-6 left-6 z-20">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-xl text-[#064268] text-xs font-bold shadow-lg group-hover:bg-[#4DB7FF] group-hover:text-white transition-colors duration-300">
                  <BiCategory size={12} />
                  {blog?.category || "Blog"}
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
    </section>
  );
}
