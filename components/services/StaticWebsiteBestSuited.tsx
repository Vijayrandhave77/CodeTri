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
    <section className="py-28 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-28">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
            Static Websites Are Ideal For
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Businesses that value speed, security, and simplicity.
          </p>
        </div>

        {/* TIMELINE */}
        <div className="relative">

          {/* HORIZONTAL LINE */}
          <div className="absolute left-0 right-0 top-1/2 h-[2px] bg-sky-300" />

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-10">

            {suitedFor.map((item, index) => {
              const isTop = index % 2 === 0;

              return (
                <div key={index} className="relative flex flex-col items-center">

                  {/* TOP CONTENT */}
                  {isTop && (
                    <>
                      <h3 className="mb-6 text-sm font-semibold text-gray-900 text-center max-w-[140px]">
                        {item.title}
                      </h3>

                      {/* VERTICAL LINE */}
                      <span className="absolute top-[40%] h-16 w-px bg-sky-300" />
                    </>
                  )}

                  {/* ICON */}
                  <div className="relative z-10">
                    <div className="absolute inset-0 rounded-full bg-[#033a69] blur-xl opacity-30" />
                    <div className="relative w-16 h-16 rounded-full bg-[#033a69] text-white flex items-center justify-center text-2xl shadow-lg">
                      {item.icon}
                    </div>
                  </div>

                  {/* BOTTOM CONTENT */}
                  {!isTop && (
                    <>
                      {/* VERTICAL LINE */}
                      <span className="absolute bottom-[40%] h-16 w-px bg-sky-300" />

                      <h3 className="mt-6 text-sm font-semibold text-gray-900 text-center max-w-[140px]">
                        {item.title}
                      </h3>
                    </>
                  )}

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
