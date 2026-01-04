import Image from "next/image";
import Link from "next/link";

const StaticWebsiteSection = ({heading,desc1,desc2,desc3,desc4}:any) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#064268] mb-6">
              {heading || "What is a Static Website?"}
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              A static website is a type of website that consists of fixed web pages.
              The content remains the same for every visitor and does not change
              unless it is manually updated by a web developer.
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Static websites are <strong>non-editable</strong> for end users.
              This means the website owner cannot update text, images, or layout
              without having basic knowledge of web technologies such as
              <strong> HTML, CSS, and JavaScript</strong>.
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed">
              If you are looking for a simple, fast, and cost-effective online presence,
              a static website is an excellent choice. However, if you need editable
              content or advanced functionality, we recommend exploring our
              <Link
                href="/services/dynamic-website"
                className="text-[#064268] font-medium hover:underline ml-1"
              >
                Dynamic Website Solutions
              </Link>.
            </p>

            <p className="text-gray-600 leading-relaxed">
              At <strong>Kodetri</strong>, we provide professionally designed static
              website solutions tailored to your business goals, brand identity,
              and budget. Our static websites are optimized for performance,
              security, and modern design standards.
            </p>
          </div>

          {/* RIGHT IMAGES – BIG + SOFT OVERLAP */}
          <div className="lg:col-span-6 relative">

            {/* Main Image */}
            <Image
              src="/img/static-blue.jpg"
              alt="Static Website Development"
              width={600}
              height={460}
              className="rounded-2xl shadow-lg object-cover w-full"
            />

            {/* Secondary Image */}
            <div className="absolute -bottom-25 -right-5 w-3/5 hidden lg:block">
              <Image
                src="/img/static.jpg"
                alt="Static Website Design"
                width={420}
                height={260}
                className="rounded-2xl shadow-xl object-cover border-4 border-white"
              />
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default StaticWebsiteSection;
