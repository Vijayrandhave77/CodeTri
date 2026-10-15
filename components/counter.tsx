import { Users, FileCheck, Award } from "lucide-react";

const stats = [
  {
    id: 1,
    icon: <Users size={48} />,
    value: "150+",
    label: "Team Members",
  },
  {
    id: 2,
    icon: <FileCheck size={48} />,
    value: "17k+",
    label: "Completed Projects",
  },
  {
    id: 3,
    icon: <Award size={48} />,
    value: "15+",
    label: "Winning Awards",
  },
];

const Counter = () => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <div className="counter-wrapper flex flex-col lg:flex-row gap-12">

          {/* LEFT SECTION (SMALL WIDTH) */}
          <div className="lg:w-2/5">
            <span className="inline-block bg-[var(--secondary-color)] text-[var(--primary-color)] text-sm font-semibold px-6 py-2 rounded-full mb-4">
              INSIGHTS
            </span>

            <h2 className="text-white text-4xl font-bold mb-6 leading-tight">
              Company <br /> Insights
            </h2>

            <ul className="space-y-4 text-gray-200">
              <li className="flex items-start gap-3">
                <span className="text-[var(--secondary-color)] text-xl">✔</span>
                Empowering Your Team with Training
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[var(--secondary-color)] text-xl">✔</span>
                Performance Proven Strategies
              </li>
            </ul>
          </div>

          {/* RIGHT SECTION (BIG WIDTH) */}
          <div className="lg:w-3/5 grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((item, index) => (
              <div key={item.id} className="counter-card">
                <div className="icon-wrapper">
                  <span className="icon-bg"></span>
                  {item.icon}
                </div>

                <h3 className="text-4xl font-bold mt-6">{item.value}</h3>
                <p className="mt-2 text-lg">{item.label}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Counter;
