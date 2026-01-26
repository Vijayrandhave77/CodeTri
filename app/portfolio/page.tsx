"use client";
import CommonBanner from "@/components/about-us/CommonBanner";

const portfolioPageProjects = [
  {
    title: "Website Design",
    category: "Web Design, App Design",
    image: "/img/static.webp",
  },
  {
    title: "Website Design",
    category: "Web Design, App Design",
    image: "/img/static.webp",
  },
  {
    title: "Website Design",
    category: "Web Design, App Design",
    image: "/img/static.webp",
  },
    {
    title: "Website Design",
    category: "Web Design, App Design",
    image: "/img/static.webp",
  },
  {
    title: "Website Design",
    category: "Web Design, App Design",
    image: "/img/static.webp",
  },  {
    title: "Website Design",
    category: "Web Design, App Design",
    image: "/img/static.webp",
  },
  

];

const PortfolioSection = () => {
  return (
    <>
      <CommonBanner
        title="Portfolio"
        imageUrl="/img/banner.jpeg"
        height="h-[400px]"
        subtitle="We are dedicated to providing the best service with our professional team."
      />

      <section className="portfolio-page-section py-20">
        <div className="portfolio-page-container max-w-6xl mx-auto px-4">
          <div className="portfolio-page-grid grid grid-cols-1 md:grid-cols-2 gap-8">
            {portfolioPageProjects.map((item, index) => (
              <div className="portfolio-page-card" key={index}>
                
                {/* Image */}
                <div className="portfolio-page-card-image">
                  <img src={item.image} alt={item.title} />
                </div>

                {/* Content */}
                <div className="portfolio-page-card-content">
                <div className="content ">
                     <h3 className="portfolio-page-card-title">
                    {item.title}
                  </h3>

                  <p className="portfolio-page-card-category">
                    {item.category}
                  </p>
                </div>
<div className="card-btn">
                    <span className="portfolio-page-card-arrow">→</span>

</div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default PortfolioSection;
