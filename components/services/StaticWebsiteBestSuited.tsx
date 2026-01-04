import {
  FiBriefcase,
  FiHome,
  FiUsers,
  FiShoppingBag,
  FiBookOpen,
  FiGlobe,
} from "react-icons/fi";

const suitedFor = [
  { icon: <FiBriefcase />, title: "Small Businesses" },
  { icon: <FiHome />, title: "Startups & New Brands" },
  { icon: <FiUsers />, title: "Personal Portfolios" },
  { icon: <FiShoppingBag />, title: "Service-Based Companies" },
  { icon: <FiBookOpen />, title: "Educational Websites" },
  { icon: <FiGlobe />, title: "Corporate Profiles" },
];

const StaticWebsiteSingleVisualTimeline = () => {
  return (
    <section className="py-28 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">

       {/* HEADER */}
<div className="text-center max-w-3xl mx-auto mb-20">
  <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
    Static Websites Are Ideal For
  </h2>
  <p className="mt-4 text-lg text-gray-600 leading-relaxed">
    Businesses that value speed, security, and simplicity —
    without the need for frequent content updates.
  </p>
</div>


        {/* TIMELINE */}
        <div className="relative">

          {/* MAIN LINE */}
          <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-gradient-to-r from-sky-200 via-sky-500 to-sky-200" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-24">
            {suitedFor.map((item, index) => {
              const isTop = index % 2 === 0;
              return (
                <div
                  key={index}
                  className={`relative flex flex-col items-center text-center ${
                    isTop ? "-translate-y-12" : "translate-y-12"
                  }`}
                >
                  {/* CONNECTOR */}
                  <div
                    className={`absolute ${
                      isTop ? "bottom-[-40px]" : "top-[-40px]"
                    } w-px h-10 bg-sky-300`}
                  />

                  {/* NODE */}
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full bg-sky-400 blur-xl opacity-30" />
                    <div className="relative w-16 h-16 rounded-full bg-sky-600 text-white flex items-center justify-center text-2xl shadow-xl">
                      {item.icon}
                    </div>
                  </div>

                  {/* TITLE */}
                  <h3 className="mt-6 text-base font-semibold text-gray-900 leading-tight">
                    {item.title}
                  </h3>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StaticWebsiteSingleVisualTimeline;
