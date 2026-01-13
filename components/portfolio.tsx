import React from "react";

const projects = [
  {
    title: "E-Commerce Website Development",
    image:
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=1200",
    category: "Web Development",
    desc: "Scalable e-commerce platform with secure payment gateway integration, product management, and performance optimization.",
  },
  {
    title: "Mobile App UI/UX Design",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1200",
    category: "Mobile Application",
    desc: "User-centric mobile application design focused on intuitive navigation, modern UI/UX, and smooth performance.",
  },
  {
    title: "Corporate Portfolio Website",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200",
    category: "Brand Identity",
    desc: "Professional portfolio and corporate website designed to strengthen brand presence and online credibility.",
  },
];

const Portfolio = () => {
  return (
    <section className="w-full py-10 ">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#0A1A4F]">Our Portfolio</h2>
          <p className="text-gray-600 mt-3 text-lg max-w-2xl mx-auto">
            Explore some of the digital solutions delivered by Kodetri
            Technologies. Our portfolio showcases high-quality web, mobile, and
            software projects designed to drive business growth and user
            engagement.
          </p>
          <div className="mt-5 mx-auto h-1 w-24 bg-gradient-to-r from-[#0B5ED7] to-[#17C3B2]" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              className="relative group rounded-3xl overflow-hidden bg-white shadow-xl"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-[420px] object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition duration-500" />
              <div
                className="absolute inset-0 flex flex-col items-center justify-center text-center px-6
                              opacity-0 group-hover:opacity-100 
                              translate-y-10 group-hover:translate-y-0 
                              transition-all duration-500 ease-out"
              >
                <span className="text-sm uppercase tracking-widest text-[#17C3B2] mb-2">
                  {project.category}
                </span>

                <h3 className="text-2xl font-semibold text-white mb-3">
                  {project.title}
                </h3>

                <p className="text-gray-200 text-sm mb-6 max-w-xs">
                  {project.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
