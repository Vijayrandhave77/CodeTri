import React from "react";

const logos = [
  { img: "https://i.ibb.co/7JpZ5nL/gardenbook.png", name: "Gardenbook" },
  { img: "https://i.ibb.co/X3jzZL3/book-hat.png", name: "Book Hat" },
  { img: "https://i.ibb.co/ZYW3VTp/penbook.png", name: "Penbook" },
  { img: "https://i.ibb.co/7pYV5hT/eduhouse.png", name: "Eduhouse" },
  { img: "https://i.ibb.co/0M7PpBx/education.png", name: "Education" },
  { img: "https://i.ibb.co/F5zJz1S/book-chat.png", name: "Book Chat" },
  { img: "https://i.ibb.co/Zg1x4Yg/owlbook.png", name: "Owlbook" },
  { img: "https://i.ibb.co/WKp7n0T/university.png", name: "University" },
];

const LogoDesignPortfolio = () => {
  return (
    <section className="py-10 bg-white">
        <div className="package-heading text-center mb-16">
          <h2 className="package-title-heading">Our Logo Design Portfolio
</h2>
          <p className="package-desc-heading">
         See how our designers for custom logos have created powerful designs that have increased our clients' sales. Being one of the top copyright logo design companies in India, we provide customised solutions for your branding requirements and grow on creative ideas.


          </p>
          <span className="package-heading-line"></span>
        </div>
      <div className="max-w-7xl mx-auto px-4">

        {/* Portfolio Box */}
        <div className="logo-portfolio-box">
          <div className="grid grid-cols-2 md:grid-cols-4">
            {logos.map((logo, index) => (
              <div key={index} className="logo-cell">
                <img src={logo.img} alt={logo.name} />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default LogoDesignPortfolio;
