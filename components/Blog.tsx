import Image from "next/image";

export default function Blog() {
  const blogs = [
    {
      image: "/img/teamwork-making-online-blog.webp",
      title: "Love Writing And Sharing",
      desc: "Dignissimos ducimus qui blanditiis praesentium voluptatum modi tempora incidunt ut labore et dolore deleniti atque corrupti lorem ipsum.",
    },
    {
      image: "/img/media-journalism-global-daily-news-content-concept.webp",
      title: "The Ultimate Consumers",
      desc: "Reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat lorem ipsum sit modi tempora incidunt ut labore.",
    },
    {
      image: "/img/blogging-gone-viral-camera-concept.webp",
      title: "It Is Beyond Blogging",
      desc: "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium sunt in culpa qui officia deserunt.",
    },
  ];

  return (
    <section className="p-5 pb-10">

      {/* Section Heading */}
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-bold text-[#064268]">
          Stay Updated With Our Latest Blogs

        </h2>
        <p className="mt-3 text-[#555555] max-w-2xl mx-auto">
          Stay updated with industry trends, best practices, and expert guides for your tech journey.
        </p>
      </div>

      {/* Blog Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {blogs.map((blog, index) => (
          <div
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
