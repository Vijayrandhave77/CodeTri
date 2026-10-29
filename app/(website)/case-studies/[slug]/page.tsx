import CommonBanner from "@/components/about-us/CommonBanner";
import GetInTouch from "@/components/about-us/GetInTouch";
import Technology from "@/components/Technology";
import Image from "next/image";
import { CheckCircle2, TrendingUp, Users, Zap, Briefcase } from "lucide-react";
import dbConnect from "@/utils/lib/dbConnect";
import CaseStudy from "@/models/CaseStudy";
import { notFound } from "next/navigation";
import { Metadata } from "next";

const fetchCaseStudy = async (slug: string) => {
  try {
    await dbConnect();
    const item = await CaseStudy.findOne({ slug, deletedAt: null }).lean();
    return item ? JSON.parse(JSON.stringify(item)) : null;
  } catch (error) {
    return null;
  }
};

export async function generateMetadata(props: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const params = await props.params;
  
  try {
    const caseStudy = await fetchCaseStudy(params.slug);
    
    if (!caseStudy) {
      return { title: "Case Study Not Found" };
    }
    
    return {
      title: `${caseStudy.name} Case Study | Kodetri Technologies`,
      description: caseStudy.shortDescription,
      alternates: {
        canonical: `/case-studies/${params.slug}`,
      },
      openGraph: {
        title: `${caseStudy.name} Case Study | Kodetri Technologies`,
        description: caseStudy.shortDescription,
        url: `https://www.kodetri.com/case-studies/${params.slug}`,
        images: caseStudy.featured_image ? [caseStudy.featured_image] : ["/sublogo.webp"],
      },
      twitter: {
        card: "summary_large_image",
        title: `${caseStudy.name} Case Study | Kodetri Technologies`,
        description: caseStudy.shortDescription,
        images: caseStudy.featured_image ? [caseStudy.featured_image] : ["/sublogo.webp"],
      },
    };
  } catch (error) {
    return { title: "Case Study | Kodetri Technologies" };
  }
}

export default async function CaseStudyDetail(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
    const caseStudy = await fetchCaseStudy(params.slug);

  if (!caseStudy) {
    notFound();
  }
  const caseStudySchema = caseStudy ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": `${caseStudy.name} Case Study`,
    "description": caseStudy.shortDescription,
    "image": caseStudy.featured_image ? [caseStudy.featured_image] : ["https://www.kodetri.com/sublogo.webp"],
    "author": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "url": "https://www.kodetri.com"
    },
    "publisher": {
      "@type": "Organization",
      "name": "Kodetri Technologies",
      "logo": {
        "@type": "ImageObject",
        "url": "https://www.kodetri.com/sublogo.webp"
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://www.kodetri.com/case-studies/${params.slug}`
    }
  } : null;

  return (
    <div className="bg-white">
      {caseStudySchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudySchema) }}
        />
      )}
      <CommonBanner
        title={caseStudy.name}
        imageUrl="/img/banner.webp"
        height="h-[450px]"
        subtitle={caseStudy.shortDescription}
      />

      <section className="py-20 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#4DB7FF]/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div data-aos="fade-right">
              <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
                Project Overview
              </span>
              <h2 className="text-4xl font-bold text-[#064268] leading-tight mb-6">
                Driving Digital Success for <span className="text-[#4DB7FF]">{caseStudy.name}</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8 whitespace-pre-line">
                {caseStudy.projectOverview || "Detailed project overview is not available at the moment. Our team focused on delivering high-quality digital solutions tailored to the client's needs."}
              </p>
              
              <div className="grid grid-cols-2 gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                <div>
                  <h4 className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-1">Client</h4>
                  <p className="text-lg font-bold text-[#064268]">{caseStudy.name}</p>
                </div>
                <div>
                  <h4 className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-1">Industry</h4>
                  <p className="text-lg font-bold text-[#064268]">{caseStudy.industry}</p>
                </div>
                {caseStudy.liveUrl && (
                  <div className="col-span-2">
                    <h4 className="text-sm text-gray-400 font-semibold uppercase tracking-wider mb-1">Live Project</h4>
                    <a href={caseStudy.liveUrl} target="_blank" rel="noreferrer" className="text-lg font-bold text-[#4DB7FF] hover:underline break-all">
                      {caseStudy.liveUrl}
                    </a>
                  </div>
                )}
              </div>
            </div>
            
            <div data-aos="fade-left" className="relative h-[500px] rounded-3xl overflow-hidden shadow-2xl group">
              <Image 
                src={caseStudy.featured_image || "/img/static.webp"} 
                alt={`${caseStudy.name} Project Overview`} 
                fill 
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#064268]/80 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {(caseStudy.challenge || !caseStudy.solution) && (
          <section className="py-20 relative">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
                <h2 className="text-3xl md:text-5xl font-bold text-[#064268] mb-6">
                  The <span className="text-[#4DB7FF]">Challenge</span>
                </h2>
                <div className="w-24 h-1 bg-[#4DB7FF] mx-auto rounded-full mb-8" />
                <p className="text-gray-600 text-lg leading-relaxed whitespace-pre-line text-left">
                  {caseStudy.challenge || "The client was facing significant hurdles in their digital transformation journey, requiring a modern, scalable approach to meet their growing business demands."}
                </p>
              </div>
            </div>
          </section>
      )}

      {(caseStudy.solution || !caseStudy.challenge) && (
          <section className="py-24 bg-[#064268] relative overflow-hidden">
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#4DB7FF]/10 rounded-full blur-[100px]" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-white/5 rounded-full blur-[80px]" />
            
            <div className="max-w-7xl mx-auto px-6 relative z-10">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div data-aos="fade-right" className="order-2 lg:order-1 relative h-[600px] rounded-3xl overflow-hidden shadow-2xl">
                  <Image 
                    src={caseStudy.featured_image || "/img/static.webp"} 
                    alt="Solution Approach" 
                    fill 
                    className="object-cover opacity-80"
                  />
                </div>
                
                <div data-aos="fade-left" className="order-1 lg:order-2 text-white">
                  <h2 className="text-3xl md:text-5xl font-bold mb-6">
                    Our <span className="text-[#4DB7FF]">Solution</span> & Strategy
                  </h2>
                  <p className="text-gray-300 text-lg leading-relaxed mb-10 whitespace-pre-line">
                    {caseStudy.solution || "We adopted a strategic, technology-driven approach to solve the client's problems, ensuring a robust and future-proof digital solution."}
                  </p>
                </div>
              </div>
            </div>
          </section>
      )}

      {caseStudy.results && caseStudy.results.length > 0 && (
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-6">
              <div className="text-center mb-16" data-aos="fade-up">
                <h2 className="text-3xl md:text-5xl font-bold text-[#064268] mb-6">
                  The <span className="text-[#4DB7FF]">Impact</span> & Results
                </h2>
                <div className="w-24 h-1 bg-[#4DB7FF] mx-auto rounded-full mb-8" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-center">
                {caseStudy.results.map((result: any, index: number) => (
                  <div key={index} className="bg-white p-10 rounded-3xl shadow-lg border border-gray-100 text-center" data-aos="zoom-in" data-aos-delay={index * 100}>
                    <div className="w-20 h-20 mx-auto bg-[#4DB7FF]/10 text-[#4DB7FF] rounded-full flex items-center justify-center mb-6">
                      <TrendingUp className="w-8 h-8" />
                    </div>
                    <h3 className="text-5xl font-black text-[#064268] mb-4">{result.stat}</h3>
                    <p className="text-gray-500 font-medium text-lg">{result.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
      )}

      <Technology />

      <GetInTouch />
    </div>
  );
}
