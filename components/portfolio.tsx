import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import dbConnect from "@/utils/lib/dbConnect";
import PortfolioModel from "@/models/Portfolio";

interface ProjectItem {
  _id?: string;
  name: string;
  slug?: string;
  shortDescription?: string;
  featured_image?: string;
  projectUrl?: string;
  category?: string;
  tags?: string[];
}

const fallbackProjects: ProjectItem[] = [
  {
    name: "Cafe and Restaurant",
    slug: "cafe-and-restaurant",
    shortDescription:
      "A modern, high-performance restaurant e-commerce platform built with Next.js. Featuring real-time order tracking, secure email OTP authentication, and seamless online payments.",
    featured_image:
      "https://res.cloudinary.com/div4y1qig/image/upload/v1785043057/portfolio/kbr0goxhbbn7nx4z7hd5.png",
    projectUrl: "https://udipi.kodetri.com/",
    category: "Restaurant & Food",
    tags: ["Next.js", "E-Commerce", "Payments"],
  },
  {
    name: "Growth Sphere",
    slug: "growth-sphere",
    shortDescription:
      "A high-impact enterprise digital consulting platform designed to accelerate B2B brand growth, lead pipeline generation, and corporate positioning.",
    featured_image:
      "https://res.cloudinary.com/div4y1qig/image/upload/v1789065545/portfolio/n4moi7mmoump5u7bldzq.png",
    projectUrl: "https://growth-sphere.kodetri.com/",
    category: "Corporate & B2B",
    tags: ["Next.js", "SEO", "Analytics"],
  },
  {
    name: "Royal Gents Salon",
    slug: "royal-gents-salon",
    shortDescription:
      "A luxury grooming and salon appointment scheduling platform featuring intuitive service discovery, appointment bookings, and VIP experience.",
    featured_image:
      "https://res.cloudinary.com/div4y1qig/image/upload/v1789149354/portfolio/cajgix4mhhm68pxwuqn1.png",
    projectUrl: "https://royal-gents.kodetri.com/",
    category: "Salon & Booking",
    tags: ["Booking Engine", "UI/UX", "Mobile Ready"],
  },
];

const getCategoryAndTags = (item: ProjectItem) => {
  if (item.category && item.tags && item.tags.length > 0) {
    return { category: item.category, tags: item.tags };
  }

  const nameLower = (item.name || "").toLowerCase();
  const descLower = (item.shortDescription || "").toLowerCase();

  if (nameLower.includes("restaurant") || nameLower.includes("cafe")) {
    return {
      category: "Restaurant & Food",
      tags: ["Next.js", "E-Commerce", "Payments"],
    };
  }
  if (nameLower.includes("growth") || nameLower.includes("sphere")) {
    return {
      category: "Corporate & B2B",
      tags: ["Next.js", "SEO", "Analytics"],
    };
  }
  if (nameLower.includes("salon") || nameLower.includes("grooming")) {
    return {
      category: "Salon & Booking",
      tags: ["Booking Engine", "UI/UX", "Mobile Ready"],
    };
  }
  if (descLower.includes("e-commerce") || descLower.includes("ecommerce")) {
    return {
      category: "E-Commerce",
      tags: ["Next.js", "Stripe", "Catalog"],
    };
  }
  if (descLower.includes("mobile") || descLower.includes("app")) {
    return {
      category: "Mobile Application",
      tags: ["React Native", "iOS / Android", "API"],
    };
  }

  return {
    category: "Custom Web App",
    tags: ["Full-Stack", "Cloud Infra", "Responsive"],
  };
};

const cleanUrlDisplay = (url?: string) => {
  if (!url) return "kodetri.com/project";
  return url.replace(/^https?:\/\//, "").replace(/\/$/, "");
};

const fetchPortfolios = async (): Promise<ProjectItem[]> => {
  try {
    await dbConnect();
    const items = await PortfolioModel.find({ deletedAt: null })
      .sort({ createdAt: -1 })
      .limit(6)
      .lean();

    if (items && items.length > 0) {
      return JSON.parse(JSON.stringify(items));
    }
  } catch (error) {
    console.error("fetchPortfolios error:", error);
  }
  return fallbackProjects;
};

export default async function Portfolio() {
  const projects = await fetchPortfolios();

  return (
    <section className="py-10 lg:py-14 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div
          data-aos="fade-up"
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10"
        >
          <div className="text-left">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#064268] tracking-tight">
              Our Portfolio
            </h2>
            <p className="text-slate-600 mt-2 text-sm sm:text-base leading-relaxed max-w-xl">
              Explore digital solutions and software projects delivered by Kodetri Technologies.
            </p>
          </div>
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-sm hover:bg-[#064268] hover:text-white hover:border-[#064268] transition-all duration-300 self-start sm:self-auto shrink-0 group"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>

        {/* Portfolio Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => {
            const { category, tags } = getCategoryAndTags(project);
            const projectTarget = project.slug
              ? `/case-studies/${project.slug}`
              : project.projectUrl || "/portfolio";

            return (
              <div
                key={project._id || index}
                data-aos="fade-up"
                data-aos-delay={(index % 3) * 100}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-[0_4px_20px_rgba(6,66,104,0.06)] hover:shadow-[0_18px_45px_rgba(6,66,104,0.13)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col"
              >
                {/* Browser Mockup Top Bar */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-50 border-b border-slate-100">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]/80" />
                    <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]/80" />
                  </div>
                  <div className="ml-2 px-2.5 py-0.5 bg-white rounded-md flex-grow text-[10px] text-slate-500 font-mono shadow-2xs truncate max-w-[180px]">
                    {cleanUrlDisplay(project.projectUrl)}
                  </div>
                  <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-400 shrink-0 ml-1">
                    {category}
                  </span>
                </div>

                {/* Project Image */}
                <Link
                  href={projectTarget}
                  className="block relative aspect-[16/10] overflow-hidden bg-slate-100"
                >
                  <Image
                    src={project.featured_image || "/img/portfolio/ecommerce.png"}
                    alt={project.name}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority={index < 3}
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                  />

                  {/* Hover Overlay Pill */}
                  <div className="absolute inset-0 bg-[#064268]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center p-4">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-white text-[#064268] text-xs font-bold rounded-full shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                      View Case Study
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>

                {/* Content Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-grow bg-white">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-md bg-[#E6F7FA] text-[#048998]">
                      {category}
                    </span>
                    {project.projectUrl && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 hover:text-[#048998] transition-colors"
                        title="Open Live Website"
                      >
                        <span>Live Demo</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  <Link href={projectTarget}>
                    <h3 className="text-lg sm:text-xl font-bold text-[#064268] group-hover:text-[#048998] transition-colors duration-300 mb-2 leading-snug line-clamp-1">
                      {project.name}
                    </h3>
                  </Link>

                  <p className="text-slate-600 text-sm leading-relaxed mb-4 line-clamp-2">
                    {project.shortDescription ||
                      "High-performance digital engineering solution delivered by Kodetri Technologies."}
                  </p>

                  {/* Tech Tags & Bottom Action */}
                  <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1.5">
                      {tags.map((tag, tIdx) => (
                        <span
                          key={tIdx}
                          className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={projectTarget}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-slate-100 group-hover:bg-[#064268] group-hover:text-white text-slate-600 transition-colors duration-300 shrink-0 ml-2"
                      aria-label={`View details for ${project.name}`}
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
