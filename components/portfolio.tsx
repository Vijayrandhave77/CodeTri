import React from "react";

const projects = [
  {
    title: "E-Commerce Website",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200",
    category: "Web Development",
  },
  {
    title: "Mobile App Design",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200",
    category: "Mobile App",
  },
  {
    title: "Portfolio Website",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200",
    category: "Web Development",
  },
];

const Portfolio = () => {
  return (
    <section className="w-full py-16 ">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0B5ED7]">
            Our Portfolio
          </h2>
          <p className="text-gray-600 mt-2 text-lg">
            Explore some of our recent projects and digital solutions
          </p>
          <div className="mt-4 mx-auto h-1 w-24 bg-gradient-to-r from-[#0B5ED7] to-[#17C3B2]" />
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative group rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-500 bg-white"
            >
              {/* Image */}
              <div className="h-64 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transform transition-transform duration-500 ease-in-out group-hover:scale-105 group-hover:rotate-1"
                />
              </div>

              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Content */}
              <div className="p-6 text-center relative">
                <span className="text-sm text-[#17C3B2] font-medium">
                  {project.category}
                </span>
                <h3 className="text-xl font-semibold text-gray-800 mt-2 mb-4">
                  {project.title}
                </h3>
                <button
                  className="px-6 py-2 rounded-full bg-gradient-to-r from-[#0B5ED7] to-[#17C3B2] text-white font-medium hover:opacity-90 transition"
                >
                  View Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
