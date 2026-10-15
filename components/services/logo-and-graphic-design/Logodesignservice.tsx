
import {
  FiSettings,
  FiAward,
  FiEdit3,
  FiHeadphones,
  FiCheckCircle,
} from "react-icons/fi";

/* LEFT CARD (Heading ke niche) */
const leftCard = {
  title: "We understand your business requirements",
  desc: `With over 11 years of experience in the sector, we are confident that
  we understand the type of branding that small businesses and startups require.
  You can find all the necessary brand designs required to launch a new firm,
  beginning with a corporate logo.`,
  icon: <FiSettings />,
};

/* RIGHT SIDE – 4 CARDS */
const rightCards = [
  {
    title: "High quality",
    desc: `We only work with qualified graphic and logo designers. All of our logos,
    social media, stationery, websites, and other materials are guaranteed to
    make your business launch a new firm.`,
    icon: <FiAward />,
  },
  {
    title: "Custom designs",
    desc: `Because not all consumers prefer DIY logo creator tools, that's why we
    provide custom logo designs that look unique.`,
    icon: <FiEdit3 />,
  },
  {
    title: "24/7 dedicated support",
    desc: `Our highly collaborative team of professional logo designers cooperate
    and support each other smoothly.`,
    icon: <FiHeadphones />,
  },
  {
    title: "100% original design",
    desc: `We hate copycats, that's why we stand out from the crowd and always
    come up with unique quality logo designs.`,
    icon: <FiCheckCircle />,
  },
];

const Logodesignservice = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#4DB7FF]/5 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-3 gap-12 items-start">

          {/* LEFT SIDE */}
          <div>
            <span className="inline-block py-1.5 px-4 rounded-full bg-[#4DB7FF]/10 text-[#064268] text-xs font-bold tracking-widest uppercase mb-6 border border-[#4DB7FF]/20">
              OUR SERVICES
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-[#064268] leading-tight mb-12">
              Graphic and Logo <span className="text-[#4DB7FF]">Design Services</span>
            </h2>

            {/* Left single card */}
            <div className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 hover:shadow-[0_20px_40px_rgba(6,66,104,0.08)] transition-all duration-300 group">
              <div className="w-14 h-14 bg-[#f0f9ff] text-[#4DB7FF] group-hover:bg-[#064268] group-hover:text-white rounded-2xl flex items-center justify-center text-2xl mb-6 transition-colors duration-300">
                {leftCard.icon}
              </div>
              <h3 className="text-xl font-bold text-[#064268] mb-4">{leftCard.title}</h3>
              <p className="text-gray-600 leading-relaxed text-sm">{leftCard.desc}</p>
            </div>
          </div>

          {/* RIGHT SIDE – 4 CARDS */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {rightCards.map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.04)] border border-gray-100 hover:-translate-y-2 hover:shadow-[0_20px_40px_rgba(6,66,104,0.08)] transition-all duration-300 group relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#064268] to-[#4DB7FF] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <div className="w-14 h-14 bg-[#f0f9ff] text-[#4DB7FF] group-hover:bg-[#064268] group-hover:text-white rounded-2xl flex items-center justify-center text-2xl mb-6 transition-colors duration-300">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold text-[#064268] mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Logodesignservice;
