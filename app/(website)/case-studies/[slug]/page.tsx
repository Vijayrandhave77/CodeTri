import dbConnect from "@/utils/lib/dbConnect";
import CaseStudy from "@/models/CaseStudy";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import CaseStudyActions from "@/components/case-studies/CaseStudyActions";
import TechBadge from "@/components/case-studies/TechBadge";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  TrendingUp,
  Zap,
  Target,
  Building2,
  AlertTriangle,
  Award,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

const fetchCaseStudy = async (slug: string) => {
  try {
    await dbConnect();
    const item = await CaseStudy.findOne({ slug, deletedAt: null }).lean();
    return item ? JSON.parse(JSON.stringify(item)) : null;
  } catch (error) {
    return null;
  }
};

const fetchRelatedCaseStudies = async (currentSlug: string) => {
  try {
    await dbConnect();
    const items = await CaseStudy.find({ slug: { $ne: currentSlug }, deletedAt: null })
      .sort({ createdAt: -1 })
      .limit(3)
      .lean();
    return items ? JSON.parse(JSON.stringify(items)) : [];
  } catch (error) {
    return [];
  }
};

export async function generateMetadata(
  props: { params: Promise<{ slug: string }> }
): Promise<Metadata> {
  const params = await props.params;

  try {
    const caseStudy = await fetchCaseStudy(params.slug);

    if (!caseStudy) {
      return { title: "Case Study Not Found | Kodetri Technologies" };
    }

    const image = caseStudy.featured_image
      ? [caseStudy.featured_image]
      : ["/sublogo.webp"];

    return {
      title: `${caseStudy.name} Case Study | Kodetri Technologies Indore, India`,
      description: caseStudy.shortDescription,
      keywords:
        caseStudy.technologyStack && caseStudy.technologyStack.length > 0
          ? caseStudy.technologyStack
          : [
              "Software Development Case Study",
              "Client Success Story",
              "Kodetri Technologies",
              "Indore IT Agency",
            ],
      alternates: {
        canonical: `/case-studies/${params.slug}`,
      },
      openGraph: {
        title: `${caseStudy.name} Case Study | Kodetri Technologies`,
        description: caseStudy.shortDescription,
        url: `https://www.kodetri.com/case-studies/${params.slug}`,
        siteName: "Kodetri Technologies",
        locale: "en_IN",
        type: "article",
        images: [
          {
            url: caseStudy.featured_image || "/sublogo.webp",
            width: 1200,
            height: 630,
            alt: `${caseStudy.name} Case Study`,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: `${caseStudy.name} Case Study | Kodetri Technologies`,
        description: caseStudy.shortDescription,
        images: image,
        creator: "@kodetri",
      },
    };
  } catch (error) {
    return { title: "Case Study | Kodetri Technologies" };
  }
}

export default async function CaseStudyDetail(props: {
  params: Promise<{ slug: string }>;
}) {
  const params = await props.params;
  const [caseStudy, relatedCaseStudies] = await Promise.all([
    fetchCaseStudy(params.slug),
    fetchRelatedCaseStudies(params.slug),
  ]);

  if (!caseStudy) {
    notFound();
  }

  const pageUrl = `https://www.kodetri.com/case-studies/${params.slug}`;

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${caseStudy.name} Case Study`,
    description: caseStudy.shortDescription,
    image: caseStudy.featured_image
      ? [caseStudy.featured_image]
      : ["https://www.kodetri.com/sublogo.webp"],
    datePublished: caseStudy.createdAt,
    dateModified: caseStudy.updatedAt || caseStudy.createdAt,
    inLanguage: "en",
    articleSection: caseStudy.industry,
    keywords:
      caseStudy.technologyStack?.join(", ") ||
      "software, web development, custom applications, case study",
    author: {
      "@type": "Organization",
      name: "Kodetri Technologies Engineering Team",
      url: "https://www.kodetri.com",
    },
    publisher: {
      "@type": "Organization",
      name: "Kodetri Technologies",
      url: "https://www.kodetri.com",
      logo: {
        "@type": "ImageObject",
        url: "https://www.kodetri.com/sublogo.webp",
      },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Indore",
        addressLocality: "Indore",
        addressRegion: "Madhya Pradesh",
        postalCode: "452001",
        addressCountry: "IN",
      },
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": pageUrl,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://www.kodetri.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Case Studies",
        item: "https://www.kodetri.com/case-studies",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: caseStudy.name,
        item: pageUrl,
      },
    ],
  };

  const hasResults =
    Array.isArray(caseStudy.results) &&
    caseStudy.results.length > 0 &&
    caseStudy.results.some((r: any) => r?.stat || r?.label);

  const techStackList: string[] = Array.isArray(caseStudy.technologyStack)
    ? caseStudy.technologyStack.filter((t: any) => typeof t === "string" && t.trim().length > 0)
    : [];

  return (
    <div className="bg-white text-slate-800 antialiased">
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ========================================================================= */}
      {/* 1. HEADER (Title, Short Description, Industry)                           */}
      {/* ========================================================================= */}
      <header className="pt-10 pb-8 md:pt-14 md:pb-10 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Breadcrumb Navigation */}
          <div data-aos="fade-down" className="mb-5">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-[#064268] uppercase tracking-wider transition-colors duration-150 group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-150 group-hover:-translate-x-1" />
              <span>Back to Case Studies</span>
            </Link>
          </div>

          {/* Industry Badge */}
          {caseStudy.industry && (
            <div data-aos="fade-up" className="flex items-center gap-3 mb-4">
              <span className="inline-flex items-center gap-1.5 py-1 px-3.5 rounded-full bg-slate-100 text-[#064268] text-xs font-bold tracking-wider uppercase border border-slate-200">
                <Building2 className="w-3.5 h-3.5 text-[#064268]" />
                {caseStudy.industry}
              </span>
            </div>
          )}

          {/* Main Headline */}
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl sm:text-5xl md:text-5xl lg:text-6xl font-black text-[#064268] tracking-tight leading-[1.14] mb-4 max-w-5xl"
          >
            {caseStudy.name}
          </h1>

          {/* Headline Subtitle / Short Description */}
          {caseStudy.shortDescription && (
            <p
              data-aos="fade-up"
              data-aos-delay="150"
              className="text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed font-normal max-w-3xl"
            >
              {caseStudy.shortDescription}
            </p>
          )}
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. SPECS STRIP & FEATURED IMAGE                                           */}
      {/* ========================================================================= */}
      <section className="py-8 md:py-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Metadata Specs Strip */}
          <div
            data-aos="fade-up"
            className={`grid gap-5 sm:gap-6 p-6 sm:p-7 rounded-2xl bg-[#f8fafc] border border-slate-200 shadow-2xs mb-8 md:mb-10 ${
              caseStudy.liveUrl ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"
            }`}
          >
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Client / Project
              </span>
              <p className="text-base sm:text-lg font-bold text-[#064268]">{caseStudy.name}</p>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Industry
              </span>
              <div className="flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-[#064268]" />
                <p className="text-base sm:text-lg font-bold text-[#064268]">{caseStudy.industry}</p>
              </div>
            </div>

            {caseStudy.liveUrl && (
              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                  Live Platform
                </span>
                <a
                  href={caseStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-base sm:text-lg font-bold text-[#064268] hover:underline transition-all group"
                >
                  <span className="truncate max-w-[200px] sm:max-w-[240px]">
                    {caseStudy.liveUrl.replace(/^https?:\/\//, "")}
                  </span>
                  <ExternalLink className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            )}
          </div>

          {/* Project Featured Image */}
          {caseStudy.featured_image && (
            <div
              data-aos="zoom-in"
              className="relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm flex items-center justify-center"
            >
              <div className="relative w-full h-[320px] sm:h-[440px] md:h-[540px]">
                <Image
                  src={caseStudy.featured_image}
                  alt={`${caseStudy.name} Project Showcase`}
                  fill
                  priority
                  sizes="(max-width: 1200px) 100vw, 1152px"
                  className="object-contain p-2 sm:p-4"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. PROJECT OVERVIEW (Only if stored in DB)                                */}
      {/* ========================================================================= */}
      {caseStudy.projectOverview && (
        <section className="py-12 md:py-16 bg-white border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start">
              <div className="lg:col-span-4" data-aos="fade-right">
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#064268] leading-tight mb-3">
                  Project Overview
                </h2>
                <div className="w-12 h-1 bg-[#064268] rounded-full" />
              </div>

              <div className="lg:col-span-8" data-aos="fade-left">
                <div className="text-slate-700 text-base sm:text-lg leading-relaxed whitespace-pre-line font-normal">
                  {caseStudy.projectOverview}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 4. THE CHALLENGE & SOLUTION (Unified High-Contrast Architecture)           */}
      {/* ========================================================================= */}
      {(caseStudy.challenge || caseStudy.solution || techStackList.length > 0) && (
        <section className="py-14 md:py-20 bg-slate-100/70 border-b border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12" data-aos="fade-up">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#064268] tracking-tight leading-tight mb-3">
                The Challenge & Engineered Solution
              </h2>
              <div className="w-14 h-1 bg-[#064268] mx-auto rounded-full mb-3.5" />
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                From diagnosing critical bottlenecks to delivering an enterprise-ready digital platform for {caseStudy.name}.
              </p>
            </div>

            {/* Side-by-side Comparative Container */}
            <div className="relative">
              {/* Desktop Center Transformation Arrow Pill */}
              {caseStudy.challenge && (caseStudy.solution || techStackList.length > 0) && (
                <div className="hidden lg:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20 items-center justify-center w-12 h-12 rounded-full bg-white border-2 border-slate-200 shadow-xl text-[#064268]">
                  <ArrowRight className="w-5 h-5 text-[#00c5cc]" />
                </div>
              )}

              <div
                className={`grid gap-8 items-stretch ${
                  caseStudy.challenge && (caseStudy.solution || techStackList.length > 0)
                    ? "grid-cols-1 lg:grid-cols-2"
                    : "grid-cols-1 max-w-3xl mx-auto"
                }`}
              >
                {/* 1. THE CHALLENGE CARD */}
                {caseStudy.challenge && (
                  <div
                    data-aos="fade-right"
                    className="relative flex flex-col justify-between rounded-3xl bg-white p-8 sm:p-10 border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
                  >
                    {/* Background Watermark Number */}
                    <span className="text-8xl sm:text-9xl font-black text-slate-100 absolute -top-4 -right-2 select-none pointer-events-none font-mono">
                      01
                    </span>

                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-11 h-11 rounded-2xl bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center shadow-2xs">
                          <AlertTriangle className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black text-[#064268] tracking-tight">
                          The Challenge
                        </h3>
                      </div>

                      <div className="text-slate-700 text-sm sm:text-base leading-relaxed whitespace-pre-line font-normal pl-4 border-l-2 border-rose-300">
                        {caseStudy.challenge}
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. THE SOLUTION CARD */}
                {(caseStudy.solution || techStackList.length > 0) && (
                  <div
                    data-aos="fade-left"
                    className="relative flex flex-col justify-between rounded-3xl bg-[#064268] text-white p-8 sm:p-10 border border-[#085282] shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden"
                  >
                    {/* Ambient Glow */}
                    <div className="absolute -top-16 -right-16 w-48 h-48 bg-[#00c5cc]/20 rounded-full blur-3xl pointer-events-none" />
                    <div className="absolute -bottom-16 -left-16 w-48 h-48 bg-[#042b3d] rounded-full blur-3xl pointer-events-none" />

                    {/* Background Watermark Number */}
                    <span className="text-8xl sm:text-9xl font-black text-white/5 absolute -top-4 -right-2 select-none pointer-events-none font-mono">
                      02
                    </span>

                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-6">
                        <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 text-[#00c5cc] flex items-center justify-center shadow-inner">
                          <CheckCircle2 className="w-5 h-5" />
                        </div>
                        <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                          Engineered Solution
                        </h3>
                      </div>

                      {caseStudy.solution && (
                        <div className="text-slate-200 text-sm sm:text-base leading-relaxed whitespace-pre-line font-normal pl-4 border-l-2 border-[#00c5cc]">
                          {caseStudy.solution}
                        </div>
                      )}
                    </div>

                    {techStackList.length > 0 && (
                      <div className="mt-8 pt-5 border-t border-white/10 relative z-10">
                        <span className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-2.5">
                          Technologies Utilized
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {techStackList.map((tech: string, index: number) => (
                            <TechBadge key={index} tech={tech} />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 5. MEASURABLE RESULTS (Only if stored in DB)                              */}
      {/* ========================================================================= */}
      {hasResults && (
        <section className="py-14 md:py-18 relative overflow-hidden bg-gradient-to-b from-[#f8fafc] via-white to-[#f8fafc] border-b border-slate-200">
          {/* Subtle ambient light effects */}
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#64bcd0]/10 rounded-full blur-3xl pointer-events-none -z-0" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#064268]/5 rounded-full blur-3xl pointer-events-none -z-0" />

          <div className="max-w-6xl mx-auto px-5 sm:px-8 relative z-10">
            {/* Header */}
            <div className="text-center max-w-2xl mx-auto mb-10 md:mb-12" data-aos="fade-up">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#064268] tracking-tight leading-tight mb-3">
                Measurable Results
              </h2>
              <div className="w-14 h-1 bg-[#064268] mx-auto rounded-full mb-3.5" />
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Key performance indicators and quantifiable outcomes delivered for {caseStudy.name}.
              </p>
            </div>

            {/* Metric Cards Grid */}
            <div
              className={`grid gap-6 ${
                caseStudy.results.length === 1
                  ? "grid-cols-1 max-w-md mx-auto"
                  : caseStudy.results.length === 2
                  ? "grid-cols-1 sm:grid-cols-2 max-w-3xl mx-auto"
                  : caseStudy.results.length === 4
                  ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto"
              }`}
            >
              {caseStudy.results.map((result: any, index: number) => {
                const resultIcons = [TrendingUp, Zap, Target, Award, ShieldCheck];
                const IconComponent = resultIcons[index % resultIcons.length];

                return (
                  <div
                    key={index}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    className="relative group bg-white rounded-2xl p-7 sm:p-8 border border-slate-200/90 shadow-2xs hover:shadow-lg hover:border-[#00c5cc]/50 transition-all duration-300 hover:-translate-y-1.5 flex flex-col items-center text-center overflow-hidden"
                  >
                    {/* Hover ambient accent blob */}
                    <div className="absolute -top-16 -right-16 w-36 h-36 bg-gradient-to-br from-[#00c5cc]/20 to-[#064268]/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500 pointer-events-none" />

                    {/* Top row: Icon */}
                    <div className="w-full flex items-center justify-center mb-4 relative z-10">
                      <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#064268]/5 to-[#00c5cc]/15 text-[#064268] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#064268] group-hover:text-white transition-all duration-300 shadow-2xs">
                        <IconComponent className="w-5 h-5 transition-transform duration-300" />
                      </div>
                    </div>

                    {/* Stat Number */}
                    {result.stat && (
                      <div className="my-2 relative z-10">
                        <span className="text-4xl sm:text-5xl font-black tracking-tight text-[#064268] bg-gradient-to-r from-[#064268] via-[#085282] to-[#0097a7] bg-clip-text text-transparent group-hover:scale-105 inline-block transition-transform duration-300">
                          {result.stat}
                        </span>
                      </div>
                    )}

                    {/* Label */}
                    {result.label && (
                      <p className="mt-2 text-sm sm:text-base font-semibold text-slate-600 group-hover:text-slate-800 transition-colors leading-relaxed relative z-10">
                        {result.label}
                      </p>
                    )}

                    {/* Bottom accent glow line on hover */}
                    <div className="absolute bottom-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-[#00c5cc] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ========================================================================= */}
      {/* 6. CTA (CALL TO ACTION & SHARE)                                           */}
      {/* ========================================================================= */}
      <section className="py-12 md:py-16 bg-[#064268] text-white border-t border-[#085282]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center" data-aos="fade-up">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight mb-3.5">
            Ready to Engineer Your Own <br className="hidden sm:block" />
            Digital Success Story?
          </h2>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mx-auto mb-6">
            Partner with Kodetri Technologies, Indore&apos;s premier software engineering firm. We design, build, and scale world-class web and mobile platforms built for measurable ROI.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-7">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-white text-[#064268] font-bold text-sm shadow-md hover:bg-slate-100 transition-colors"
            >
              <span>Start Your Project</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="https://wa.me/918817854361"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#084f7c] hover:bg-[#0a5d91] text-white font-semibold text-sm border border-white/20 transition-colors"
            >
              <span>Chat on WhatsApp</span>
            </a>
          </div>

          {/* Social Share Strip */}
          <div className="max-w-md mx-auto pt-6 border-t border-white/10 text-left">
            <div className="bg-[#084f7c] rounded-2xl p-3.5 border border-white/15">
              <CaseStudyActions
                slug={caseStudy.slug}
                title={caseStudy.name}
                liveUrl={caseStudy.liveUrl}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. EXPLORE MORE CASE STUDIES (From DB)                                     */}
      {/* ========================================================================= */}
      {relatedCaseStudies.length > 0 && (
        <section className="py-14 md:py-18 bg-[#f8fafc] border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
              <div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#064268]">
                  Explore Other Client Success Stories
                </h3>
              </div>
              <Link
                href="/case-studies"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#064268] hover:underline transition-all group"
              >
                <span>View all Case Studies</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {relatedCaseStudies.map((item: any, index: number) => (
                <div
                  key={item._id || index}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="group bg-white rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all duration-200 border border-slate-200 hover:-translate-y-1 flex flex-col h-full"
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
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[#064268]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-4">
                      <span className="inline-flex items-center justify-center w-10 h-10 bg-white rounded-full text-[#064268] shadow-md">
                        <ArrowUpRight className="w-5 h-5" />
                      </span>
                    </div>
                  </Link>

                  <div className="p-6 flex flex-col flex-grow">
                    <div className="mb-2">
                      <span className="inline-block py-0.5 px-2.5 rounded-full bg-slate-100 text-[#064268] text-[11px] font-bold uppercase tracking-wider border border-slate-200">
                        {item.industry}
                      </span>
                    </div>
                    <Link href={`/case-studies/${item.slug}`}>
                      <h4 className="text-lg font-bold text-[#064268] hover:underline transition-all mb-2 line-clamp-1">
                        {item.name}
                      </h4>
                    </Link>
                    <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-2 mb-4 font-normal flex-grow">
                      {item.shortDescription}
                    </p>

                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between mt-auto">
                      <Link
                        href={`/case-studies/${item.slug}`}
                        className="text-[#064268] font-bold text-xs tracking-wider uppercase hover:underline transition-all"
                      >
                        Read Case Study
                      </Link>
                      <Link
                        href={`/case-studies/${item.slug}`}
                        className="w-7 h-7 rounded-full bg-slate-100 text-[#064268] flex items-center justify-center group-hover:bg-[#064268] group-hover:text-white transition-colors"
                        aria-label={`Read case study for ${item.name}`}
                      >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
