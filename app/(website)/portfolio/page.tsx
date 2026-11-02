import { Metadata } from "next";
import CommonBanner from "@/components/about-us/CommonBanner";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Pagination from "@/components/Common/Pagination";
import dbConnect from "@/utils/lib/dbConnect";
import Portfolio from "@/models/Portfolio";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Portfolio | Web & Custom Software Projects | Kodetri Technologies Indore",
  description:
    "Explore our featured portfolio of high-performance web development, custom software engineering, and mobile application projects delivered for startups and global enterprises by Kodetri Technologies.",
  keywords: [
    "Kodetri Portfolio",
    "Web Development Portfolio Indore",
    "Custom Software Projects India",
    "Mobile App Development Case Studies",
    "Next.js Development Agency Portfolio",
    "IT Company Indore Past Work",
  ],
  alternates: {
    canonical: "/portfolio",
  },
  openGraph: {
    title: "Our Portfolio | Web & Custom Software Projects | Kodetri Technologies",
    description:
      "Explore high-performance web development, custom software engineering, and mobile application projects delivered by Kodetri Technologies.",
    url: "https://www.kodetri.com/portfolio",
    siteName: "Kodetri Technologies",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/sublogo.webp",
        width: 1200,
        height: 630,
        alt: "Kodetri Technologies Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Portfolio | Kodetri Technologies",
    description:
      "Explore high-performance web development and custom software projects delivered by Kodetri Technologies.",
    images: ["/sublogo.webp"],
    creator: "@kodetri",
  },
};

const fetchPortfolios = async (page: number, count: number) => {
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
    const result = await (Portfolio as any).paginate(query, options);
    return JSON.parse(JSON.stringify(result));
  } catch (error) {
    console.error("fetchPortfolios error:", error);
    return null;
  }
};

const PortfolioSection = async (props: {
  searchParams: Promise<{ page?: string; count?: string }>;
}) => {
  const searchParams = await props.searchParams;
  const page = Number(searchParams?.page) || 1;
  const count = Number(searchParams?.count) || 6;

  const portfolioData = await fetchPortfolios(page, count);
  const currentProjects = portfolioData?.data || portfolioData?.docs || [];

  const portfolioSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "Kodetri Technologies - Web & Software Portfolio",
    "description":
      "Featured portfolio of custom software, enterprise web applications, and mobile apps built by Kodetri Technologies.",
    "url": "https://www.kodetri.com/portfolio",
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
      "itemListElement": currentProjects.map((p: any, idx: number) => ({
        "@type": "ListItem",
        "position": idx + 1,
        "item": {
          "@type": "CreativeWork",
          "name": p.name || p.title,
          "description": p.shortDescription || "Software development project by Kodetri Technologies",
          "url": p.slug
            ? `https://www.kodetri.com/case-studies/${p.slug}`
            : p.projectUrl || "https://www.kodetri.com/portfolio",
          "image": p.featured_image || "https://www.kodetri.com/sublogo.webp",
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
        "name": "Portfolio",
        "item": "https://www.kodetri.com/portfolio",
      },
    ],
  };

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(portfolioSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <CommonBanner
        title="Our Creative Portfolio"
        imageUrl="/img/banner.webp"
        lineColor="border-[#064268]"
        subtitle="Explore our journey of transforming ideas into digital excellence through innovative design and custom software development."
      />

      <section className="py-12 md:py-16 bg-[#F8FAFC] relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#64bcd0]/5 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#064268]/5 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {currentProjects.map((item: any, index: number) => {
              const projectTarget = item.slug
                ? `/case-studies/${item.slug}`
                : item.projectUrl || "/case-studies";

              return (
                <div
                  key={item._id || index}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-[0_4px_25px_rgba(6,66,104,0.06)] border border-slate-200/80 hover:shadow-[0_20px_50px_rgba(6,66,104,0.14)] transition-all duration-500 hover:-translate-y-2 flex flex-col h-full"
                  data-aos="fade-up"
                  data-aos-delay={(index % 3) * 100}
                >
                  {/* Browser Mockup Top Bar */}
                  <div className="flex items-center gap-1.5 px-4 py-2 bg-gray-50 group-hover:bg-[#064268]/5 transition-colors border-b border-gray-100">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                    <div className="ml-2 px-2.5 py-0.5 bg-white rounded-md flex-grow text-[10px] text-gray-500 font-mono shadow-2xs truncate">
                      {item.projectUrl || `https://kodetri.com/project-${index + 1}`}
                    </div>
                  </div>

                  {/* Project Image */}
                  <Link
                    href={projectTarget}
                    className="block relative aspect-[16/10] overflow-hidden bg-slate-100"
                  >
                    <Image
                      src={item.featured_image || "/img/static.webp"}
                      alt={item.name || item.title || "Portfolio Project"}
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
                          View Case Study
                        </p>
                      </div>
                    </div>
                  </Link>

                  {/* Card Content */}
                  <div className="p-5 sm:p-6 bg-white flex flex-col flex-grow">
                    <h2 className="text-lg sm:text-xl font-bold text-[#064268] group-hover:text-[#64bcd0] transition-colors duration-300 mb-1.5 leading-snug line-clamp-1">
                      {item.name || item.title}
                    </h2>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-2 mb-4 font-normal">
                      {item.shortDescription || item.category || "Custom digital solution engineered by Kodetri Technologies."}
                    </p>

                    <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                      <Link
                        href={projectTarget}
                        className="text-[#064268] font-bold text-xs tracking-wider uppercase hover:text-[#64bcd0] transition-colors"
                      >
                        VIEW CASE STUDY
                      </Link>
                      <Link
                        href={projectTarget}
                        className="w-7 h-7 rounded-full bg-[#064268]/5 text-[#064268] flex items-center justify-center group-hover:bg-[#064268] group-hover:text-white transition-all duration-300"
                        aria-label={`View case study for ${item.name || "project"}`}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {currentProjects.length === 0 && (
            <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-gray-200">
              <p className="text-gray-500 font-medium">No portfolio projects found at the moment.</p>
            </div>
          )}

          {portfolioData && portfolioData.totalPages > 1 && (
            <div data-aos="fade-up" className="mt-14">
              <Pagination data={portfolioData} />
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
                Let&apos;s Build Together
              </span>
              <h3 className="text-2xl md:text-4xl font-extrabold tracking-tight leading-tight mb-4">
                Have a Project in Mind? Let&apos;s Engineer Your Digital Vision.
              </h3>
              <p className="text-gray-200 text-sm md:text-base leading-relaxed mb-8">
                Partner with Kodetri Technologies, Indore&apos;s premier software engineering firm.
                We design, develop, and scale high-performance web platforms and mobile applications
                tailored for global impact.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white text-[#064268] font-bold text-sm shadow-lg hover:bg-gray-100 hover:shadow-xl transition-all"
                >
                  <span>Start Your Project</span>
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

export default PortfolioSection;
