import {
  Zap,
  ShieldCheck,
  LayoutTemplate,
  Store,
  Search,
  Wallet
} from "lucide-react";

const features = [
  {
    title: "Easy to Manage & Update",
    desc: "Dynamic websites allow you to update pages, content, and media anytime without technical expertise, keeping your site fresh and engaging.",
    icon: LayoutTemplate
  },
  {
    title: "SEO Supportive Structure",
    desc: "Built with SEO-friendly architecture that helps search engines index your content efficiently and improve online visibility.",
    icon: Search
  },
  {
    title: "Cost-Efficient for Growth",
    desc: "Dynamic websites offer long-term value with scalable features, making them a budget-friendly solution for future business expansion.",
    icon: Wallet
  },
  {
    title: "Multi-Functional Capabilities",
    desc: "Supports blogs, contact forms, admin panels, galleries, and more—designed to keep visitors engaged longer.",
    icon: Store
  },
  {
    title: "Responsive Web Design",
    desc: "Delivers a seamless and engaging experience across mobiles, tablets, and desktops with advanced responsive layouts.",
    icon: Zap
  },
  {
    title: "Higher User Interaction",
    desc: "Interactive elements, dynamic content, and modern visuals encourage users to explore and interact more with your website.",
    icon: ShieldCheck
  }
];

export default function DynamicWebsiteFeatures() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">

        {/* Heading */}
        <div className="max-w-3xl mb-14">
          <h2 className="text-4xl font-bold text-[#033a69]">
            Features of Dynamic Website Design
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Flexible, interactive, and scalable websites designed to grow
            alongside your business.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="group rounded-3xl p-8 bg-[#033a69]
                         transition-all duration-300
                         hover:-translate-y-2 hover:bg-[#033a69]
                         shadow-lg"
            >
              {/* Icon */}
              <div
                className="w-14 h-14 rounded-2xl bg-white
                           flex items-center justify-center mb-6
                           transition group-hover:scale-110"
              >
                <item.icon className="w-7 h-7 text-[#064268]" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-white mb-3">
                {item.title}
              </h3>
              <p className="text-white/80 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
