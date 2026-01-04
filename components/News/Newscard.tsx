import React from "react";
import { ArrowRight, User } from "lucide-react";

const newsData = [
  {
    image:
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80",
    date: "20 Dec, 2022",
    author: "Admin",
    title: "Over ride the digital divide with additional",
    desc: "Lorem ipsum dolor sit amet, coned sectetur nottte elit sed do.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
    date: "20 Dec, 2022",
    author: "Admin",
    title: "Over ride the digital divide with additional",
    desc: "Lorem ipsum dolor sit amet, coned sectetur nottte elit sed do.",
  },
  {
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80",
    date: "20 Dec, 2022",
    author: "Admin",
    title: "Over ride the digital divide with additional",
    desc: "Lorem ipsum dolor sit amet, coned sectetur nottte elit sed do.",
  },
];

export default function Newscard() {
  return (
    <section className="py-20 ">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {newsData.map((item, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              {/* Image Wrapper */}
              <div className="overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-60 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Date & Author */}
                <div className="flex items-center gap-4 mb-4">
                  <span className="bg-[#0B5ED7] text-white text-xs px-4 py-2 rounded-full font-medium">
                    {item.date}
                  </span>

                  <span className="flex items-center gap-2 text-gray-500 text-sm">
                    <User size={14} />
                    by {item.author}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-gray-900 leading-snug mb-2">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-500 text-sm mb-4">
                  {item.desc}
                </p>

                {/* Read More */}
                <a
                  href="news/dfdsf"
                  className="mt-2 inline-flex items-center gap-2 text-gray-700 font-medium hover:text-[#0B5ED7] transition"
                >
                  Read More <ArrowRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
