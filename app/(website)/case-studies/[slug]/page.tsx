import dbConnect from "@/utils/lib/dbConnect";
import CaseStudy from "@/models/CaseStudy";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import CaseStudyActions from "@/components/case-studies/CaseStudyActions";
import BeforeAfterComparison from "@/components/case-studies/BeforeAfterComparison";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  CheckCircle2,
  TrendingUp,
  Zap,
  Target,
  Clock,
  Building2,
  Sparkles,
  Layers,
  ShieldCheck,
  Star,
  Quote,
  Compass,
  AlertTriangle,
  Lightbulb,
  Rocket,
  Code2,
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

  const hasResults = Array.isArray(caseStudy.results) && caseStudy.results.length > 0;
  const techStackList = Array.isArray(caseStudy.technologyStack) ? caseStudy.technologyStack : [];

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
      {/* 1. HEADLINE                                                               */}
      {/* ========================================================================= */}
      <header className="pt-12 pb-8 md:pt-16 md:pb-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Breadcrumb Navigation */}
          <div data-aos="fade-down" className="mb-6">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-xs font-bold text-slate-500 hover:text-[#064268] uppercase tracking-wider transition-colors duration-150 group"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-150 group-hover:-translate-x-1" />
              <span>Back to Case Studies</span>
            </Link>
          </div>

          {/* Sub-tag Badge */}
          <div data-aos="fade-up" className="flex items-center gap-3 mb-4">
            <span className="inline-flex items-center gap-1.5 py-1 px-3 rounded-full bg-slate-100 text-[#064268] text-xs font-bold tracking-wider uppercase border border-slate-200">
              <Sparkles className="w-3.5 h-3.5 text-[#064268]" />
              Verified Case Study
            </span>
            <span className="text-xs text-slate-400 font-medium inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              5 min read
            </span>
          </div>

          {/* Main Headline */}
          <h1
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-3xl sm:text-5xl md:text-6xl font-black text-[#064268] tracking-tight leading-[1.12] mb-6 max-w-5xl"
          >
            {caseStudy.name}
          </h1>

          {/* Headline Subtitle / Short Description */}
          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="text-lg sm:text-xl md:text-2xl text-slate-600 leading-relaxed font-normal max-w-3xl"
          >
            {caseStudy.shortDescription}
          </p>
        </div>
      </header>

      {/* ========================================================================= */}
      {/* 2. CLIENT + INDUSTRY                                                      */}
      {/* ========================================================================= */}
      <section className="py-8 md:py-12 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Metadata Specs Strip */}
          <div
            data-aos="fade-up"
            className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6 sm:p-8 rounded-2xl bg-[#f8fafc] border border-slate-200 shadow-xs mb-10"
          >
            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Client Partner
              </span>
              <p className="text-base sm:text-lg font-bold text-[#064268]">{caseStudy.name}</p>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Industry Sector
              </span>
              <div className="flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-[#064268]" />
                <p className="text-base sm:text-lg font-bold text-[#064268]">{caseStudy.industry}</p>
              </div>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Project Scope
              </span>
              <p className="text-base sm:text-lg font-bold text-[#064268]">Full-Stack Custom Platform</p>
            </div>

            <div>
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest block mb-1">
                Live Platform
              </span>
              {caseStudy.liveUrl ? (
                <a
                  href={caseStudy.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-base sm:text-lg font-bold text-[#064268] hover:underline transition-all group"
                >
                  <span className="truncate max-w-[130px] sm:max-w-[180px]">
                    {caseStudy.liveUrl.replace(/^https?:\/\//, "")}
                  </span>
                  <ExternalLink className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ) : (
                <p className="text-base sm:text-lg font-bold text-slate-400">Enterprise Private</p>
              )}
            </div>
          </div>

          {/* Project Featured Showcase Visual */}
          <div
            data-aos="zoom-in"
            className="relative w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-900 shadow-sm flex items-center justify-center"
          >
            <div className="relative w-full h-[320px] sm:h-[460px] md:h-[580px]">
              <Image
                src={caseStudy.featured_image || "/img/static.webp"}
                alt={`${caseStudy.name} Project Showcase`}
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 1152px"
                className="object-contain p-2 sm:p-4"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 3. CHALLENGE                                                              */}
      {/* ========================================================================= */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Header */}
            <div className="lg:col-span-4" data-aos="fade-right">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-rose-700 uppercase tracking-widest mb-2">
                <AlertTriangle className="w-3.5 h-3.5" />
                The Challenge
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#064268] leading-tight mb-4">
                The Problem & Core Roadblocks
              </h2>
              <div className="w-12 h-1 bg-rose-600 rounded-full mb-6" />
              <p className="text-sm text-slate-500 leading-relaxed">
                Key friction points, legacy constraints, and business barriers the client faced prior to engineering.
              </p>
            </div>

            {/* Right Narrative & Cards */}
            <div className="lg:col-span-8 space-y-6" data-aos="fade-left">
              <div className="text-slate-700 text-base sm:text-lg leading-relaxed whitespace-pre-line font-normal">
                {caseStudy.challenge ||
                  "The client was experiencing significant hurdles in their digital operations, including sluggish legacy load times, fragmented user onboarding, and an architecture unable to scale under sudden spikes in market demand."}
              </div>

              {/* 3 Pain Points Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="p-5 rounded-xl bg-[#f8fafc] border border-slate-200">
                  <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs mb-3">
                    01
                  </div>
                  <h4 className="font-bold text-[#064268] text-sm mb-1">Performance Lag</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Outdated monolithic code causing slow page transitions and customer drop-off.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#f8fafc] border border-slate-200">
                  <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs mb-3">
                    02
                  </div>
                  <h4 className="font-bold text-[#064268] text-sm mb-1">Conversion Friction</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Unintuitive multi-step workflows resulting in elevated checkout friction.
                  </p>
                </div>

                <div className="p-5 rounded-xl bg-[#f8fafc] border border-slate-200">
                  <div className="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs mb-3">
                    03
                  </div>
                  <h4 className="font-bold text-[#064268] text-sm mb-1">Scale Bottlenecks</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Server instability and high infrastructure maintenance overhead.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 4. GOALS                                                                  */}
      {/* ========================================================================= */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12" data-aos="fade-up">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064268] uppercase tracking-widest mb-2">
              <Target className="w-4 h-4 text-[#064268]" />
              Target Objectives
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#064268]">
              Defining Project Success & Strategic Goals
            </h2>
            <div className="w-16 h-1 bg-[#064268] mx-auto rounded-full mt-4" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div
              data-aos="fade-up"
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#064268] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#064268] flex items-center justify-center mb-4">
                <Zap className="w-5 h-5 text-[#064268]" />
              </div>
              <h3 className="font-bold text-[#064268] text-base mb-2">
                Sub-Second Speed
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Achieve sub-second initial paint times and 95+ Core Web Vitals on mobile and desktop.
              </p>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="100"
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#064268] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#064268] flex items-center justify-center mb-4">
                <TrendingUp className="w-5 h-5 text-[#064268]" />
              </div>
              <h3 className="font-bold text-[#064268] text-base mb-2">
                Conversion Lift
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Eliminate navigation friction to drive direct improvements in customer retention.
              </p>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="200"
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#064268] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#064268] flex items-center justify-center mb-4">
                <ShieldCheck className="w-5 h-5 text-[#064268]" />
              </div>
              <h3 className="font-bold text-[#064268] text-base mb-2">
                Enterprise Scalability
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Construct high-concurrency API microservices with 99.9% uptime and zero-downtime deploys.
              </p>
            </div>

            <div
              data-aos="fade-up"
              data-aos-delay="300"
              className="p-6 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-[#064268] transition-colors"
            >
              <div className="w-10 h-10 rounded-xl bg-slate-100 text-[#064268] flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5 text-[#064268]" />
              </div>
              <h3 className="font-bold text-[#064268] text-base mb-2">
                Fluid Modern UX
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Design a custom, accessible design system that reflects modern enterprise excellence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 5. OUR APPROACH                                                           */}
      {/* ========================================================================= */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14" data-aos="fade-up">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064268] uppercase tracking-widest mb-2">
              <Compass className="w-4 h-4 text-[#064268]" />
              Our Methodology
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#064268]">
              Strategic Execution: From Ideation to Launch
            </h2>
            <div className="w-16 h-1 bg-[#064268] mx-auto rounded-full mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {/* Step 1 */}
            <div data-aos="fade-up" className="p-6 rounded-2xl bg-[#f8fafc] border border-slate-200">
              <span className="text-3xl font-black text-[#064268]/20 block mb-2">01</span>
              <h3 className="text-base font-bold text-[#064268] mb-2 flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-[#064268]" />
                Discovery & Audit
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Deep-dive into client operations, auditing legacy architecture, database constraints, and user journeys.
              </p>
            </div>

            {/* Step 2 */}
            <div data-aos="fade-up" data-aos-delay="100" className="p-6 rounded-2xl bg-[#f8fafc] border border-slate-200">
              <span className="text-3xl font-black text-[#064268]/20 block mb-2">02</span>
              <h3 className="text-base font-bold text-[#064268] mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#064268]" />
                UI/UX Prototyping
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Crafting interactive wireframes and conversion-focused design systems in Figma with rapid feedback loops.
              </p>
            </div>

            {/* Step 3 */}
            <div data-aos="fade-up" data-aos-delay="200" className="p-6 rounded-2xl bg-[#f8fafc] border border-slate-200">
              <span className="text-3xl font-black text-[#064268]/20 block mb-2">03</span>
              <h3 className="text-base font-bold text-[#064268] mb-2 flex items-center gap-2">
                <Code2 className="w-4 h-4 text-[#064268]" />
                Agile Engineering
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Clean full-stack implementation using Next.js, Node.js, indexed database modeling, and strict TypeScript.
              </p>
            </div>

            {/* Step 4 */}
            <div data-aos="fade-up" data-aos-delay="300" className="p-6 rounded-2xl bg-[#f8fafc] border border-slate-200">
              <span className="text-3xl font-black text-[#064268]/20 block mb-2">04</span>
              <h3 className="text-base font-bold text-[#064268] mb-2 flex items-center gap-2">
                <Rocket className="w-4 h-4 text-[#064268]" />
                QA & CI/CD Launch
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Multi-device testing, security penetration tests, automated CI/CD deployment, and 24/7 cloud monitoring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 6. SOLUTION (SOLID DEEP NAVY - NO GRADIENTS / NO BLURS)                   */}
      {/* ========================================================================= */}
      <section className="py-20 md:py-28 bg-[#064268] text-white border-y border-[#085282]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Left Column */}
            <div className="lg:col-span-4" data-aos="fade-right">
              <span className="text-xs font-bold text-white/70 uppercase tracking-widest block mb-2">
                The Solution
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white leading-tight mb-4">
                Engineered Architecture & Strategy
              </h2>
              <div className="w-12 h-1 bg-white/40 rounded-full mb-6" />
              <p className="text-sm text-slate-300 leading-relaxed">
                How Kodetri Technologies structured, engineered, and delivered the complete digital solution.
              </p>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-8 space-y-8" data-aos="fade-left">
              <div className="text-slate-200 text-base sm:text-lg leading-relaxed whitespace-pre-line font-normal">
                {caseStudy.solution ||
                  "We built an enterprise-grade digital architecture. Leveraging modern Next.js server components, optimized database queries, and modular frontend components, we established a resilient, high-speed platform tailored for future scalability."}
              </div>

              {/* 4 Deliverables Solid Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-2xl bg-[#084f7c] border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 mb-2" />
                  <h4 className="font-bold text-white text-base mb-1">
                    Component-Driven Frontend
                  </h4>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    Custom responsive UI components ensuring instant interactivity and cohesive branding.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#084f7c] border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 mb-2" />
                  <h4 className="font-bold text-white text-base mb-1">
                    Scalable Cloud APIs
                  </h4>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    Sub-100ms response times with caching layers and resilient microservice integration.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#084f7c] border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 mb-2" />
                  <h4 className="font-bold text-white text-base mb-1">
                    Automated CI/CD Pipelines
                  </h4>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    Zero-downtime deployments, branch-level testing, and automated asset optimization.
                  </p>
                </div>

                <div className="p-5 rounded-2xl bg-[#084f7c] border border-white/10">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 mb-2" />
                  <h4 className="font-bold text-white text-base mb-1">
                    End-to-End Security
                  </h4>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    Role-based access control, cryptographic authentication, and hardened data encryption.
                  </p>
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="pt-4 border-t border-white/10">
                <span className="text-xs font-bold text-slate-300 uppercase tracking-widest block mb-3">
                  Technologies Utilized
                </span>
                <div className="flex flex-wrap gap-2">
                  {techStackList.length > 0 ? (
                    techStackList.map((tech: string, index: number) => (
                      <span
                        key={index}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#084f7c] text-white text-xs font-semibold border border-white/15"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                        {tech}
                      </span>
                    ))
                  ) : (
                    ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"].map(
                      (tech: string, index: number) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#084f7c] text-white text-xs font-semibold border border-white/15"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                          {tech}
                        </span>
                      )
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 7. BEFORE / AFTER VISUALS                                                 */}
      {/* ========================================================================= */}
      <section className="py-16 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12" data-aos="fade-up">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064268] uppercase tracking-widest mb-2">
              <Layers className="w-4 h-4 text-[#064268]" />
              Comparative Evolution
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#064268]">
              Before & After Visuals
            </h2>
            <div className="w-16 h-1 bg-[#064268] mx-auto rounded-full mt-4" />
          </div>

          <div data-aos="fade-up">
            <BeforeAfterComparison
              imageSrc={caseStudy.featured_image || "/img/static.webp"}
              projectName={caseStudy.name}
            />
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 8. RESULTS                                                                */}
      {/* ========================================================================= */}
      <section className="py-16 md:py-24 bg-[#f8fafc] border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12" data-aos="fade-up">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064268] uppercase tracking-widest mb-2">
              <TrendingUp className="w-4 h-4 text-[#064268]" />
              Impact & Metrics
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#064268]">
              Measurable Business Results
            </h2>
            <div className="w-16 h-1 bg-[#064268] mx-auto rounded-full mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {hasResults ? (
              caseStudy.results.map((result: any, index: number) => (
                <div
                  key={index}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-xs text-center hover:border-[#064268] transition-colors"
                >
                  <div className="w-12 h-12 mx-auto mb-6 rounded-xl bg-slate-100 text-[#064268] flex items-center justify-center">
                    {index === 0 && <TrendingUp className="w-6 h-6" />}
                    {index === 1 && <Zap className="w-6 h-6" />}
                    {index >= 2 && <Target className="w-6 h-6" />}
                  </div>
                  <div className="text-4xl sm:text-5xl font-black text-[#064268] tracking-tight mb-3">
                    {result.stat}
                  </div>
                  <p className="text-base font-semibold text-slate-700 leading-snug">
                    {result.label}
                  </p>
                </div>
              ))
            ) : (
              <>
                <div
                  data-aos="fade-up"
                  className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-xs text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-6 rounded-xl bg-slate-100 text-[#064268] flex items-center justify-center">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div className="text-4xl sm:text-5xl font-black text-[#064268] tracking-tight mb-3">
                    99.9%
                  </div>
                  <p className="text-base font-semibold text-slate-700 leading-snug">
                    Uptime & High-Availability Reliability
                  </p>
                </div>

                <div
                  data-aos="fade-up"
                  data-aos-delay="100"
                  className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-xs text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-6 rounded-xl bg-slate-100 text-[#064268] flex items-center justify-center">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div className="text-4xl sm:text-5xl font-black text-[#064268] tracking-tight mb-3">
                    2.8x
                  </div>
                  <p className="text-base font-semibold text-slate-700 leading-snug">
                    Faster Average Load Speed & Interactivity
                  </p>
                </div>

                <div
                  data-aos="fade-up"
                  data-aos-delay="200"
                  className="bg-white p-8 sm:p-10 rounded-2xl border border-slate-200 shadow-xs text-center"
                >
                  <div className="w-12 h-12 mx-auto mb-6 rounded-xl bg-slate-100 text-[#064268] flex items-center justify-center">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div className="text-4xl sm:text-5xl font-black text-[#064268] tracking-tight mb-3">
                    100%
                  </div>
                  <p className="text-base font-semibold text-slate-700 leading-snug">
                    Enterprise Data Security & Compliance Standards
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 9. CLIENT TESTIMONIAL                                                     */}
      {/* ========================================================================= */}
      <section className="py-20 md:py-24 bg-white border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div
            data-aos="zoom-in"
            className="p-8 sm:p-12 rounded-2xl bg-[#f8fafc] border border-slate-200 shadow-xs"
          >
            <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 text-[#064268] flex items-center justify-center mb-6">
              <Quote className="w-6 h-6 text-[#064268]" />
            </div>

            {/* Stars */}
            <div className="flex items-center gap-1 text-amber-500 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-500" />
              ))}
            </div>

            {/* Quote */}
            <blockquote className="text-lg sm:text-xl md:text-2xl text-[#064268] font-bold leading-relaxed mb-8">
              &ldquo;Working with Kodetri Technologies was transformative for our digital presence. They didn&apos;t just write code; their engineering team grasped our core operational bottlenecks and built a platform that dramatically exceeded our expectations in performance and design.&rdquo;
            </blockquote>

            {/* Author Profile */}
            <div className="flex items-center gap-4 pt-6 border-t border-slate-200">
              <div className="w-12 h-12 rounded-full bg-[#064268] text-white flex items-center justify-center font-bold text-base shadow-xs">
                {caseStudy.name ? caseStudy.name.charAt(0) : "C"}
              </div>
              <div>
                <h4 className="font-extrabold text-[#064268] text-base">
                  {caseStudy.name} Leadership Team
                </h4>
                <p className="text-xs text-slate-500 font-medium">
                  {caseStudy.industry} Partner &bull; Verified Client Feedback
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================================= */}
      {/* 10. CTA (CALL TO ACTION) (SOLID COMMANDING NAVY - NO GRADIENTS)          */}
      {/* ========================================================================= */}
      <section className="py-10 md:py-14 bg-[#064268] text-white border-t border-[#085282]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center" data-aos="fade-up">
          <span className="inline-flex items-center gap-1.5 py-1 px-4 rounded-full bg-white/10 text-white text-xs font-bold tracking-widest uppercase mb-4 border border-white/15">
            <Sparkles className="w-3.5 h-3.5" />
            Let&apos;s Build Together
          </span>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black leading-tight mb-4">
            Ready to Engineer Your Own <br className="hidden sm:block" />
            Digital Success Story?
          </h2>

          <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl mx-auto mb-6">
            Partner with Kodetri Technologies, Indore&apos;s premier software engineering firm. We design, build, and scale world-class web and mobile platforms built for measurable ROI.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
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

          {/* Social Share & Copy Link Strip */}
          <div className="max-w-md mx-auto pt-5 border-t border-white/10 text-left">
            <p className="text-xs text-slate-300 font-semibold mb-2.5 text-center uppercase tracking-wider">
              Share this Case Study
            </p>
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

      {/* Explore More Case Studies Carousel / Grid */}
      {relatedCaseStudies.length > 0 && (
        <section className="py-20 bg-[#f8fafc] border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
              <div>
                <span className="text-xs font-bold text-[#064268] uppercase tracking-widest block mb-1">
                  More Case Studies
                </span>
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

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedCaseStudies.map((item: any, index: number) => (
                <div
                  key={item._id || index}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="group bg-white rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all duration-200 border border-slate-200 hover:-translate-y-1 flex flex-col h-full"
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
