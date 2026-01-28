import Image from "next/image";
import Link from "next/link";

const DynamicWebsiteSection = ({
  heading,
  desc1,
  desc2,
  desc3,
  desc4,
}: any) => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          {/* LEFT CONTENT */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#033a69] mb-6">
              {heading || "What is a Dynamic Website?"}
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              A dynamic website provides the flexibility to update and manage
              content whenever needed. Unlike static websites that display the
              same content to every visitor, dynamic websites can present
              different content across multiple pages.
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Dynamic websites are fully <strong>editable</strong>, allowing
              users to update text, images, and other content without requiring
              any web design, development, or technical knowledge.
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed">
              These websites are ideal for businesses that require frequent
              updates, interactive features, blogs, service pages, or product
              management functionality.
            </p>

            <p className="text-gray-600 leading-relaxed">
              At <strong>Kodetrin</strong>, we offer affordable and scalable
              dynamic website solutions designed to match your business goals
              and budget. Our dynamic websites make content editing simple,
              secure, and efficient.
            </p>
          </div>

          {/* RIGHT IMAGES – BIG + SOFT OVERLAP */}
          <div className="lg:col-span-6 relative">

            {/* Main Image */}
            <Image
              src="/img/static-blue.jpg"
              alt="Dynamic Website Development"
              width={600}
              height={460}
              className="rounded-2xl shadow-lg object-cover w-full"
            />

            {/* Secondary Image */}
            <div className="absolute -bottom-25 -right-5 w-3/5 hidden lg:block">
              <Image
                src="/img/static.jpg"
                alt="Dynamic Website Design"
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

export default DynamicWebsiteSection;
