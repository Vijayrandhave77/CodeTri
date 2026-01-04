import React from "react";

const tools = [
  { name: "Photoshop", icon: "Ps", color: "bg-[#001d34]", textColor: "text-[#31a8ff]" },
  { name: "Figma", icon: "https://upload.wikimedia.org/wikipedia/commons/3/33/Figma-logo.svg", isImage: true },
  { name: "Illustrator", icon: "Ai", color: "bg-[#330000]", textColor: "text-[#ff9a00]" },
  { name: "Sketch", icon: "https://upload.wikimedia.org/wikipedia/commons/5/59/Sketch_Logo.svg", isImage: true },
  { name: "Blender", icon: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Blender_logo_no_text.svg", isImage: true },
  { name: "HTML5", icon: "https://upload.wikimedia.org/wikipedia/commons/6/61/HTML5_logo_and_wordmark.svg", isImage: true },
  { name: "CSS3", icon: "https://upload.wikimedia.org/wikipedia/commons/d/d5/CSS3_logo_and_wordmark.svg", isImage: true },
  { name: "Notion", icon: "https://upload.wikimedia.org/wikipedia/commons/4/45/Notion_app_logo.png", isImage: true },
  { name: "React", icon: "https://upload.wikimedia.org/wikipedia/commons/a/a7/React-icon.svg", isImage: true },
];

export default function Technology2() {
  return (
    <section className="relative z-10 py-20">
      <div className="max-w-7xl mx-auto px-6 h-full grid grid-cols-1 lg:grid-cols-12 gap-16">

        {/* LEFT STICKY HEADING */}
        <div className="lg:col-span-4 sticky top-24 flex items-start">
          <h1 className="text-7xl leading-[1.05] font-bold text-[#111] tracking-tight">
            My <br />
            favorite <br />
            stack
          </h1>
        </div>

        {/* RIGHT SCROLLABLE */}
        <div className="lg:col-span-8 h-[calc(100vh-6rem)] overflow-y-auto pr-4 tech-right-scroll">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 py-8">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="group bg-white rounded-[36px] p-10 aspect-square
                  flex flex-col items-center justify-center
                  transition-all duration-300 ease-out
                  hover:-translate-y-2
                  hover:shadow-[0_30px_60px_-20px_rgba(0,0,0,0.25)]"
              >
                {/* ICON */}
                <div className="w-20 h-20 mb-6 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                  {tool.isImage ? (
                    <img src={tool.icon} alt={tool.name} className="w-full h-full object-contain" />
                  ) : (
                    <div className={`${tool.color} ${tool.textColor} w-full h-full rounded-2xl flex items-center justify-center text-3xl font-bold`}>
                      {tool.icon}
                    </div>
                  )}
                </div>

                {/* NAME */}
                <span className="text-lg font-semibold text-[#111] tracking-wide">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
