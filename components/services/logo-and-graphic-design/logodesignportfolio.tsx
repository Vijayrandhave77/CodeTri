import React from "react";

const LogoDesignPortfolio = () => {
  const logos = [
    {
      name: "Hemp Oil Pro",
      img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3f/Hemp_leaf.svg/512px-Hemp_leaf.svg.png",
    },
    {
      name: "Anna Health & Beauty",
      img: "https://cdn-icons-png.flaticon.com/512/2907/2907253.png",
    },
    {
      name: "DMJ Global Solar",
      img: "https://cdn-icons-png.flaticon.com/512/869/869869.png",
    },
    {
      name: "3DSR",
      img: "https://cdn-icons-png.flaticon.com/512/3039/3039386.png",
    },
    {
      name: "Kidzshala",
      img: "https://cdn-icons-png.flaticon.com/512/1998/1998610.png",
    },
    {
      name: "Delacombe Family Dental",
      img: "https://cdn-icons-png.flaticon.com/512/2966/2966327.png",
    },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#f7fbfc] to-white">
      <div className="max-w-7xl mx-auto px-4">

        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#064268] mb-4">
            Our Logo Design Portfolio
          </h2>
          <p className="text-gray-600 leading-relaxed">
            A showcase of creative logo designs crafted to elevate brand identity.
          </p>
        </div>

        {/* Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-8">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="group relative min-h-[120px] bg-white rounded-xl p-6
                         flex items-center justify-center overflow-hidden
                         shadow-md transition-transform duration-300
                         hover:-translate-y-2"
            >
              {/* Animated Border */}
              <span
                className="pointer-events-none absolute inset-0 rounded-xl
                           border border-transparent
                           transition-all duration-500
                           group-hover:border-[#43b5c4]"
              />

              {/* Logo */}
              <img
                src={logo.img}
                alt={logo.name}
                className="max-h-14 object-contain
                           transition-transform duration-300
                           group-hover:scale-110"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default LogoDesignPortfolio;
