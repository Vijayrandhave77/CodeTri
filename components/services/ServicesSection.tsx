import React from "react";
import {
  Monitor,
  Code2,
  Smartphone,
  Handshake,
  Layers,
  TrendingUp,
  BarChart4,
  ShieldAlert,
} from "lucide-react";

const services = [
  {
    title: "Web Designing",
    description:
      "Our whole soul aim is to design visually attractive websites to grab the attention of your customers.",
    icon: <Monitor size={32} strokeWidth={1.5} />,
  },
  {
    title: "Web Development",
    description:
      "Apart from creating visually attractive websites, we are also experts in web development.",
    icon: <Code2 size={32} strokeWidth={1.5} />,
  },
  {
    title: "Mobile App Development",
    description:
      "We create streamlined mobile applications to fit your requirements in order to serve every area.",
    icon: <Smartphone size={32} strokeWidth={1.5} />,
  },
  // {
  //   title: "IT Consulting",
  //   description:
  //     "We provide expert advice to help you navigate the complex technology landscape and optimize your operations.",
  //   icon: <Handshake size={32} strokeWidth={1.5} />,
  // },
  {
    title: "Graphic Designing",
    description:
      "Graphics deliver stronger than words; that's why we are here to showcase your ideas and elements.",
    icon: <Layers size={32} strokeWidth={1.5} />,
  },
  // {
  //   title: "Digital Marketing",
  //   description:
  //     "Online presence is not fruitful if it is not done in a proper manner. We deliver your business to your audience.",
  //   icon: <TrendingUp size={32} strokeWidth={1.5} />,
  // },
 
];

const ServicesSection = () => {
  return (
    <section className="services-page-section py-20">
      <div className="services-page-container max-w-7xl mx-auto px-4">
        <div className="services-page-grid grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div key={index} className="services-page-card text-center">
              
              <div className="services-page-card__icon">
                {service.icon}
              </div>

              <h3 className="services-page-card__title">
                {service.title}
              </h3>

              <p className="services-page-card__desc">
                {service.description}
              </p>

              <button className="services-page-card__btn">
                LEARN MORE
              </button>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
