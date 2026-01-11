import React from "react";
import {
  Headphones,
  Brush,
  Layers,
  MonitorSmartphone,
  ThumbsUp,
} from "lucide-react";

const data = [
  {
    title: "24/7 Support",
    desc: "Dedicated support to assist you anytime with your design-related queries.",
    icon: <Headphones size={20} />,
  },
  {
    title: "Creative Design",
    desc: "Visually compelling logo and graphic designs tailored to your brand identity.",
    icon: <Brush size={20} />,
  },
  {
    title: "Original Concepts",
    desc: "Every design is crafted from scratch ensuring uniqueness and originality.",
    icon: <Layers size={20} />,
  },
  {
    title: "Multi-Platform Ready",
    desc: "Designs optimized for web, print, social media, and marketing platforms.",
    icon: <MonitorSmartphone size={20} />,
  },
  {
    title: "Client Satisfaction",
    desc: "We provide revisions and support until the final design meets expectations.",
    icon: <ThumbsUp size={20} />,
  },
];

const WhyChooseForDesign = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-gray-900 mb-14">
          Why Choose Kodetri for Logo & Graphic Design
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((item, index) => (
            <div
              key={index}
              className="relative bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-lg transition"
            >
              {/* TOP RIGHT CORNER (MATCHED SIZE) */}
              <span className="absolute top-0 right-0 w-6 h-6 border-t-[3px] border-r-[3px] border-teal-600 rounded-tr-2xl" />

              {/* BOTTOM LEFT CORNER (MATCHED SIZE) */}
              <span className="absolute bottom-0 left-0 w-6 h-6 border-b-[3px] border-l-[3px] border-teal-600 rounded-bl-2xl" />

              {/* Icon */}
              <div className="w-11 h-11 bg-teal-600 rounded-lg flex items-center justify-center text-white mb-5">
                {item.icon}
              </div>

              {/* Content */}
              <h3 className="text-base font-semibold text-gray-900 mb-2">
                {item.title}
              </h3>

              <p className="text-sm text-gray-500 leading-relaxed mb-4">
                {item.desc}
              </p>

              <button className="text-sm font-medium text-gray-900 flex items-center gap-1 hover:text-teal-600 transition">
                Read More <span className="text-lg leading-none">+</span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseForDesign;
