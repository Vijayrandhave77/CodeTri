import Image from "next/image";

export default function Blog() {
  const blogs = [
    {
      image: "/img/teamwork-making-online-blog.webp",
      title: "Why Every Business Needs a Professional Website in 2025",
      desc: "Discover how a professional website helps businesses build trust, improve visibility, and generate leads in today’s digital-first world.",
    },
    {
      image: "/img/media-journalism-global-daily-news-content-concept.webp",
      title: "Web Development Trends Every Startup Should Know",
      desc: "From modern UI/UX to performance optimization, explore the latest web development trends shaping startups and growing businesses.",
    },
    {
      image: "/img/blogging-gone-viral-camera-concept.webp",
      title: "How to Choose the Right Software Development Partner",
      desc: "Learn key factors to consider when selecting a reliable software development company for your business goals and long-term growth.",
    },
  ];

  return (
    <section className="p-5 pb-10">


      <div data-aos="fade-up" className="package-heading text-center mb-16">
        <h2 className="package-title-heading">          Stay Updated With Our Latest Blogs
        </h2>
        <p className="package-desc-heading">
          Explore expert insights, development guides, and the latest technology
          trends from the team at Kodetri Technologies.
        </p>
        <span className="package-heading-line"></span>

      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {blogs.map((blog, index) => (
          <div
            data-aos="fade-up"
            data-aos-delay={index * 150}
            key={index}
            className="bg-white shadow-md rounded-lg overflow-hidden transition-transform duration-300 hover:-translate-y-1 will-change-transform p-5"
          >
            <Image
              src={blog.image}
              alt={blog.title}
              width={400}
              height={224}
              className="w-full h-56 object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />

            <div className="py-5">
              <h3 className="text-xl font-bold text-black mb-2">
                {blog.title}
              </h3>

              <p className="text-[#555555] mb-5">{blog.desc}</p>

              <a
                href="#"
                className="flex items-center text-[#064268] gap-2 font-medium transition-all hover:gap-3"
              >
                Read More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.25 12H6m11.25 0l-4.5-4.5m4.5 4.5l-4.5 4.5"
                  />
                </svg>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
