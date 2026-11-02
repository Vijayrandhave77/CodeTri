import CommonBanner from "@/components/about-us/CommonBanner";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Pagination from "@/components/Common/Pagination";
import dbConnect from "@/utils/lib/dbConnect";
import CaseStudy from "@/models/CaseStudy";
import Link from "next/link";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Client Case Studies & Success Stories | Kodetri Technologies Indore, India",
  description:
    "Explore our in-depth client case studies and digital transformation stories. See how Kodetri Technologies builds high-ROI custom software, enterprise web platforms, and mobile apps.",
  keywords: [
    "Kodetri Case Studies",
    "Software Development Case Studies",
    "Client Success Stories Indore",
    "Web Application Development ROI",
    "Enterprise Tech Case Studies India",
    "Custom SaaS Development Stories",
  ],
  alternates: {
    canonical: "/case-studies",
  },
  openGraph: {
    title: "Client Case Studies & Success Stories | Kodetri Technologies",
    description:
      "Explore real-world client case studies and digital engineering outcomes delivered by Kodetri Technologies.",
    url: "https://www.kodetri.com/case-studies",
    siteName: "Kodetri Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/sublogo.webp",
        width: 1200,
        height: 630,
        alt: "Kodetri Technologies Case Studies",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Case Studies & Success Stories | Kodetri Technologies",
    description:
      "Explore real-world client case studies and digital engineering outcomes delivered by Kodetri Technologies.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};

const fetchCaseStudies = async (page: number, count: number) => {
  try {
    await dbConnect();
    const query = { deletedAt: null };
    const options = {
      page,
      limit: count,
      sort: { createdAt: -1 },
      lean: true,
      customLabels: { docs: "data", totalDocs: "totalData" },
    };
    const result = await (CaseStudy as any).paginate(query, options);
    return JSON.parse(JSON.stringify(result));
  } catch (error) {
    console.error("fetchCaseStudies error:", error);
    return null;
  }
};

const CaseStudiesListing = async (props: {
  searchParams: Promise<{ page?: string; count?: string }>;
}) => {
  const searchParams = await props.searchParams;
  const page = Number(searchParams?.page) || 1;
  const count = Number(searchParams?.count) || 6;

  const caseStudiesData = await fetchCaseStudies(page, count);
  const caseStudies = caseStudiesData?.data || caseStudiesData?.docs || [];

  const caseStudyListSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Kodetri Technologies Case Studies & Success Stories",
    "description":
      "Client case studies and engineering outcomes for custom software, web apps, and digital solutions delivered by Kodetri Technologies.",
    "url": "https://www.kodetri.com/case-studies",
    "publisher": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "url": "https://www.kodetri.com",
      "logo": "https://www.kodetri.com/sublogo.webp",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Indore",
        "addressLocality": "Indore",
        "addressRegion": "Madhya Pradesh",
        "postalCode": "452001",
        "addressCountry": "IN",
      },
    },
    "mainEntity": {
      "@type": "ItemList",
      "itemListElement": caseStudies.map((cs: any, index: number) => ({
        "@type": "ListItem",
        "position": index + 1,
        "item": {
          "@type": "Article",
          "headline": `${cs.name} Case Study`,
          "description": cs.shortDescription,
          "url": `https://www.kodetri.com/case-studies/${cs.slug}`,
          "image": cs.featured_image || "https://www.kodetri.com/sublogo.webp",
        },
      })),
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
        "name": "Case Studies",
        "item": "https://www.kodetri.com/case-studies",
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyListSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <CommonBanner
        title="Our Success Stories"
        imageUrl="/img/banner.webp"
        lineColor="border-[#064268]"
        subtitle="Explore our journey of transforming ideas into digital excellence through innovative design and custom software engineering."
      />

      <section className="py-12 md:py-16 bg-[#F8FAFC] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#64bcd0]/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#064268]/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {caseStudies.map((item: any, index: number) => (
              <div
                key={item._id || index}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-[0_4px_25px_rgba(6,66,104,0.06)] border border-slate-200/80 hover:shadow-[0_20px_50px_rgba(6,66,104,0.14)] transition-all duration-500 hover:-translate-y-2 cursor-pointer flex flex-col h-full"
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 100}
              >
                <Link
                  href={`/case-studies/${item.slug}`}
                  className="block relative aspect-[16/10] overflow-hidden bg-slate-100"
                >
                  <Image
                    src={item.featured_image || "/img/static.webp"}
                    alt={`${item.name} Case Study`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={index < 3}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-[#064268]/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4 text-center">
                    <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      <span className="inline-flex items-center justify-center w-10 h-10 bg-[#64bcd0] rounded-full text-[#064268] mb-2 shadow-lg">
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                      <p className="text-white font-bold text-sm leading-snug">
                        Read Case Study & Metrics
                      </p>
                    </div>
                  </div>
                </Link>

                <div className="p-5 sm:p-6 bg-white flex flex-col flex-grow">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="inline-block py-0.5 px-2.5 rounded-full bg-[#064268]/5 text-[#064268] text-[11px] font-bold uppercase tracking-wider border border-[#064268]/10">
                      {item.industry}
                    </span>
                  </div>
                  <Link href={`/case-studies/${item.slug}`}>
                    <h2 className="text-lg sm:text-xl font-bold text-[#064268] group-hover:text-[#64bcd0] transition-colors duration-300 mb-2 line-clamp-2 leading-snug">
                      {item.name}
                    </h2>
                  </Link>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-3 mb-5 flex-grow font-normal">
                    {item.shortDescription}
                  </p>

                  <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                    <Link
                      href={`/case-studies/${item.slug}`}
                      className="text-[#064268] font-bold text-xs tracking-wider uppercase hover:text-[#64bcd0] transition-colors"
                    >
                      VIEW CASE STUDY
                    </Link>
                    <Link
                      href={`/case-studies/${item.slug}`}
                      className="w-7 h-7 rounded-full bg-[#064268]/5 text-[#064268] flex items-center justify-center group-hover:bg-[#064268] group-hover:text-white transition-all duration-300"
                      aria-label={`View case study for ${item.name}`}
                    >
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {caseStudies.length === 0 && (
            <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
              <p className="text-gray-500 font-medium">No case studies found at the moment.</p>
            </div>
          )}

          {caseStudiesData && caseStudiesData.totalPages > 1 && (
            <div data-aos="fade-up" className="mt-14">
              <Pagination data={caseStudiesData} />
            </div>
          )}

          {/* High-Converting Bottom Lead Generation CTA Box */}
          <div
            data-aos="fade-up"
            className="mt-20 p-8 md:p-12 rounded-[2rem] bg-gradient-to-br from-[#064268] to-[#04263c] text-white shadow-2xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#64bcd0]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-2xl">
              <span className="inline-block py-1 px-3.5 rounded-full bg-white/10 text-[#64bcd0] text-xs font-bold tracking-wider uppercase mb-4 border border-white/15">
                Drive Proven ROI
              </span>
              <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight leading-tight mb-4">
                Ready to Create Your Own Success Story?
              </h3>
              <p className="text-gray-200 text-sm md:text-base leading-relaxed mb-8">
                Partner with Kodetri Technologies, Indore&apos;s premier software engineering and
                custom web development agency. Let&apos;s build scalable, high-impact digital
                solutions tailored for your enterprise.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#064268] font-bold text-sm shadow-lg hover:bg-gray-100 hover:shadow-xl transition-all"
                >
                  <span>Discuss Your Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/website-development-company-in-indore"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/10 text-white font-semibold text-sm border border-white/20 hover:bg-white/20 transition-all"
                >
                  <span>Web Development in Indore</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaseStudiesListing;
