"use client";
import React, { useState } from "react";
import Image from "next/image";
import { ArrowRight, Calendar, User, Tag } from "lucide-react";
import Link from "next/link";
import Pagination from "@/components/Common/Pagination";

const blogs = [
  {
    tag: "Technology",
    title: "How Digital Platforms Are Transforming Modern Business",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200",
    author: "Aditya Sharma",
    date: "Oct 24, 2025",
    slug: "digital-platforms-business"
  },
  {
    tag: "Development",
    title: "The Future of Web Design: Trends to Watch in 2026",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200",
    author: "Neha Verma",
    date: "Nov 12, 2025",
    slug: "future-web-design-2026"
  },
  {
    tag: "Security",
    title: "Why Cyber Security is the Top Priority for Startups",
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200",
    author: "Vikram Raj",
    date: "Dec 05, 2025",
    slug: "cyber-security-startups"
  },
  {
    tag: "Strategy",
    title: "Strategic Planning for Technical Debt Management",
    image: "https://images.unsplash.com/photo-1454165833767-0e96ef69c331?q=80&w=1200",
    author: "Priya Das",
    date: "Jan 10, 2026",
    slug: "strategic-planning-tech-debt"
  },
  {
    tag: "Cloud",
    title: "Migrating to Serverless: A Practical Guide for Enterprises",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=1200",
    author: "Siddharth Malhotra",
    date: "Feb 02, 2026",
    slug: "migrating-to-serverless"
  },
  {
    tag: "UI/UX",
    title: "The Psychology of Color in Enterprise Software",
    image: "https://images.unsplash.com/photo-1586717791821-3f44a563eb4c?q=80&w=1200",
    author: "Ananya Iyer",
    date: "Feb 15, 2026",
    slug: "psychology-of-color-ui"
  },
  {
    tag: "Mobile",
    title: "React Native vs Flutter: Choosing the Right Stack for 2026",
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=1200",
    author: "Rohan Kapoor",
    date: "Mar 01, 2026",
    slug: "react-native-vs-flutter-2026"
  },
];

const Blogcard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const totalPages = Math.ceil(blogs.length / itemsPerPage);
  const currentBlogs = blogs.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <section className="py-24 bg-gray-50 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#4DB7FF]/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        <div className="text-center mb-16 max-w-3xl mx-auto" data-aos="fade-up">
          <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-4 border border-[#4DB7FF]/20">
            INSIGHTS & NEWS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-6">
            Latest From Our <span className="text-[#4DB7FF]">Journal</span>
          </h2>
          <div className="w-24 h-1 bg-[#4DB7FF] mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {currentBlogs.map((blog, index) => (
            <article
              key={index}
              className="group bg-white rounded-[2rem] overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_30px_70px_rgba(6,66,104,0.12)] transition-all duration-500 hover:-translate-y-3 flex flex-col h-full"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              {/* Image Container */}
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={blog.image}
                  alt={blog.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#064268]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Tag Badge */}
                <div className="absolute top-6 left-6 z-20">
                  <span className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-xl text-[#064268] text-xs font-bold shadow-lg group-hover:bg-[#4DB7FF] group-hover:text-white transition-colors duration-300">
                    <Tag size={12} />
                    {blog.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-8 flex flex-col flex-grow">
                {/* Meta Information */}
                <div className="flex items-center gap-5 text-gray-400 text-xs font-bold tracking-widest uppercase mb-4">
                  <span className="flex items-center gap-1.5 group-hover:text-[#4DB7FF] transition-colors">
                    <Calendar size={14} />
                    {blog.date}
                  </span>
                  <span className="flex items-center gap-1.5 group-hover:text-[#4DB7FF] transition-colors">
                    <User size={14} />
                    {blog.author}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-[#064268] leading-tight mb-6 group-hover:text-[#4DB7FF] transition-colors duration-300">
                  {blog.title}
                </h3>

                {/* Footer Link */}
                <div className="mt-auto pt-6 border-t border-gray-50">
                  <Link
                    href={`/blog/${blog.slug}`}
                    className="inline-flex items-center gap-3 text-[#064268] font-bold text-sm tracking-widest uppercase group/link"
                  >
                    Read Narrative
                    <span className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center group-hover/link:bg-[#064268] group-hover/link:text-white transition-all duration-300 translate-x-0 group-hover/link:translate-x-1">
                      <ArrowRight size={16} />
                    </span>
                  </Link>
                </div>
              </div>

              {/* Hover Accent Bar */}
              <div className="h-1.5 w-full bg-gradient-to-r from-[#064268] to-[#4DB7FF] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
            </article>
          ))}
        </div>

        {/* Pagination */}
        <div data-aos="fade-up">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        </div>
      </div>
    </section>
  );
};

export default Blogcard;
