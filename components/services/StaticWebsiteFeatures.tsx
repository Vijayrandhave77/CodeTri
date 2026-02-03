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
    title: "Lightning-Fast Performance",
    desc: "Static websites load instantly without server-side processing.",
    icon: Zap
  },
  {
    title: "Enhanced Security",
    desc: "No database or backend reduces security vulnerabilities.",
    icon: ShieldCheck
  },
  {
    title: "Simple & Reliable",
    desc: "Clean structure that is easy to manage and maintain.",
    icon: LayoutTemplate
  },
  {
    title: "Perfect for Small Businesses",
    desc: "Ideal for startups, portfolios, and business websites.",
    icon: Store
  },
  {
    title: "SEO-Friendly",
    desc: "Optimized structure helps improve search engine rankings.",
    icon: Search
  },
  {
    title: "Cost-Effective",
    desc: "Affordable development and low hosting costs.",
    icon: Wallet
  }
];

export default function StaticWebsiteFeatures() {
  return (
    <section className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">

        {/* Heading */}
        <div className="max-w-3xl mb-14">
          <h2 className="text-4xl font-bold text-[#033a69]">
            Features of Static Website Design
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            High-performance, secure, and visually clean websites designed
            for modern businesses.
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
                <item.icon className="w-7 h-7 text-[#033a69]" />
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
