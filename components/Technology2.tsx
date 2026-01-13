import React from "react";

const tools = [
  {
    name: "Photoshop",
    icon: "Ps",
    color: "bg-[#001d34]",
    textColor: "text-[#31a8ff]",
  },
  {
    name: "Figma",
    icon: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg",
    isImage: true,
  },
  {
    name: "Illustrator",
    icon: "Ai",
    color: "bg-[#330000]",
    textColor: "text-[#ff9a00]",
  },
  {
    name: "Sketch",
    icon: "https://upload.wikimedia.org/wikipedia/commons/5/59/Sketch_Logo.svg",
    isImage: true,
  },
  {
    name: "Blender",
    icon: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Blender_logo_no_text.svg",
    isImage: true,
  },
  {
    name: "HTML5",
    icon: "https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg",
    isImage: true,
  },
  {
    name: "CSS3",
    icon: "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg",
    isImage: true,
  },
  {
    name: "Notion",
    icon: "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png",
    isImage: true,
  },
  {
    name: "React",
    icon: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg",
    isImage: true,
  },
];

export default function Technology2() {
  return (
    <section className="relative z-10 py-14">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* LEFT HEADING */}
        <div className="lg:col-span-4 lg:sticky lg:top-24">
          <h2 className="text-5xl leading-tight font-bold text-[#0a2540]">
            My <br />
            Favorite <br />
            Stack
          </h2>
          <p className="mt-4 text-gray-500 text-sm max-w-xs">
            Tools & technologies I use to design and build modern digital
            products.
          </p>
        </div>

        {/* RIGHT GRID */}
        <div className="lg:col-span-8 max-h-[520px] overflow-y-auto pr-3 tech-right-scroll">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 py-4">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="group bg-white rounded-2xl p-6
                  flex flex-col items-center justify-center
                  border border-gray-100
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:shadow-lg"
              >
                {/* ICON */}
                <div className="w-14 h-14 mb-4 flex items-center justify-center transition-transform group-hover:scale-105">
                  {tool.isImage ? (
                    <img
                      src={tool.icon}
                      alt={tool.name}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div
                      className={`${tool.color} ${tool.textColor}
                      w-full h-full rounded-xl
                      flex items-center justify-center
                      text-xl font-bold`}
                    >
                      {tool.icon}
                    </div>
                  )}
                </div>

                {/* NAME */}
                <span className="text-sm font-semibold text-[#0a2540]">
                  {tool.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
