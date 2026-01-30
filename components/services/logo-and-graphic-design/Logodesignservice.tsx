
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
    <section className="lds-section">
      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-3 gap-10 items-start">

          {/* LEFT SIDE */}
          <div >
            <span className="lds-badge">OUR SERVICES</span>
            <h2 className="lds-heading mb-12">
              Graphic and Logo Design Services
            </h2>

            {/* Left single card */}
            <div className="lds-card">
              <div className="lds-icon">{leftCard.icon}</div>
              <h3 className="lds-card-title">{leftCard.title}</h3>
              <p className="lds-card-desc">{leftCard.desc}</p>
            </div>
          </div>

          {/* RIGHT SIDE – 4 CARDS */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            {rightCards.map((item, index) => (
              <div key={index} className="lds-card">
                <div className="lds-icon">{item.icon}</div>
                <h3 className="lds-card-title">{item.title}</h3>
                <p className="lds-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Logodesignservice;
