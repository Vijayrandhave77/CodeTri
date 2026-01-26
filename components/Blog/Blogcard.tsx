import React from "react";
import { ArrowRight, Calendar, User } from "lucide-react";

const blogs = [
  {
    tag: "Teach",
    title: "How to Avoid the Biggest College Admission Mistakes",
    image:
      "https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=1200",
    author: "Roboth smith",
    date: "Oct, 23, 2025",
  },
  {
    tag: "Learn",
    title: "How Digital Platforms Are Shaping Business Schools",
    image:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1200",
    author: "Roboth smith",
    date: "Oct, 23, 2025",
  },
  {
    tag: "Study",
    title: "Why Business Students Need Tech Skills for the Future",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1200",
    author: "Roboth smith",
    date: "Oct, 23, 2025",
  },
];

const Blogcard = () => {
  return (
    <section className="blog-section py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog, index) => (
            <div key={index} className="blog-card overflow-hidden">
              {/* Image */}
              <div className="relative p-5">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="blog-image w-full h-56 object-cover transition-transform duration-500 hover:scale-105"
                />

                {/* Badge */}
                <span className="blog-badge absolute top-8 left-8 text-sm font-medium px-5 py-2 rounded-lg">
                  {blog.tag}
                </span>
              </div>

              {/* Content */}
              <div className="px-8 pb-8">
                {/* Meta */}
                <div className="flex items-center gap-6 text-sm blog-meta mb-4">
                  <span className="flex items-center gap-2">
                    <Calendar size={16} className="blog-meta-icon" />
                    {blog.date}
                  </span>

                  <span className="flex items-center gap-2">
                    <User size={16} className="blog-meta-icon" />
                    {blog.author}
                  </span>
                </div>

                {/* Title */}
                <h3 className="blog-title text-xl font-semibold leading-snug">
                  {blog.title}
                </h3>

                {/* Link */}
                <a href="blog/dfdsf" className="blog-link mt-6">
                  More Details <ArrowRight size={18} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blogcard;
