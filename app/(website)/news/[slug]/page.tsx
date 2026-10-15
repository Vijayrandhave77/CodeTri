import CommonBanner from "@/components/about-us/CommonBanner";
import { serviceProvider } from "@/utils/serviceProvider";
import { formatDate } from "@/utils/helpers/dateHelper";
import Link from "next/link";
import { Calendar, Tag } from "lucide-react";
import { BiCategory } from "react-icons/bi";
import { Metadata, ResolvingMetadata } from "next";

const fetchData = async (slug: string) => {
  try {
    const serverProvider = await serviceProvider();
    const response = await serverProvider.getMethod(`/api/blog/${slug}?type=news`)
    return response?.data;
  } catch (error) {
    return null;
  }
}

const fetchRecentNews = async (slug: string) => {
  try {
    const serverProvider = await serviceProvider();
    const response = await serverProvider.getMethod(`/api/blog/${slug}?page=1&count=4&type=news&recent=true`);
    return response?.data?.data || response?.data || [];
  } catch (error) {
    console.log(error);
    return [];
  }
}

export async function generateMetadata(
  props: { params: Promise<{ slug: string }> },
  parent: ResolvingMetadata
): Promise<Metadata> {
  const params = await props.params;
  const slug = params.slug;
  const data = await fetchData(slug);

  return {
    title: data?.meta_title || data?.title || "News Detail",
    description: data?.meta_description || "Read our latest news and updates.",
    openGraph: {
      images: data?.featured_image ? [data.featured_image] : [],
    },
  };
}

const NewsDetail = async (props: { params: Promise<{ slug: string }> }) => {
  const params = await props.params;
  const [data, recentNews]: any = await Promise.all([
    fetchData(params.slug),
    fetchRecentNews(params.slug)
  ]);

  return (
    <>
      <CommonBanner
        title="News Detail"
        imageUrl="/img/banner.webp"
        lineColor="border-green-500"
        height="h-[400px]"
        subtitle="We are dedicated to providing the best service with our professional team."
      />

      <section className="bg-[#f6f9f8] py-12 md:py-20">
        <div className="max-w-[1180px] mx-auto px-4 flex flex-col lg:flex-row gap-10">

          <div className="w-full lg:w-[760px]">

            <div className="mb-6 md:mb-8">
              <img
                src={data?.featured_image || "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1400"}
                alt={data?.title || "News Image"}
                className="w-full h-[240px] md:h-[420px] object-cover rounded-[14px]"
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
                {recentNews?.length > 0 ? (
                  recentNews?.map((recentItem: any, index: number) => (
                    <div key={index}>
                      <Link href={`/news/${recentItem?.slug || ""}`}>
                        <img
                          src={recentItem?.featured_image || "/img/Image-not-found.webp"}
                          alt={recentItem?.title || "Recent post"}
                          className="w-full h-[160px] md:h-[180px] object-cover rounded-[14px] transition-transform duration-500 hover:opacity-90"
                        />
                      </Link>

                      <div className="flex items-center gap-1.5 text-[13px] md:text-[14px] text-gray-500 mt-3 md:mt-4">
                        <Calendar size={14} />
                        <span>{recentItem?.createdAt ? formatDate(recentItem.createdAt) : "Recently"}</span>
                      </div>

                      <Link href={`/news/${recentItem?.slug || ""}`}>
                        <h5 className="text-[16px] md:text-[18px] leading-[24px] md:leading-[26px] text-gray-900 mt-3 hover:text-blue-600 transition-colors">
                          {recentItem?.title}
                        </h5>
                      </Link>

                      {index !== recentNews?.length - 1 && (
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

export default NewsDetail;
