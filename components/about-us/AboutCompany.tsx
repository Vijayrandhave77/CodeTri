import Image from "next/image";
import Link from "next/link";

const AboutCompany = () => {
  return (
    <section className="py-16 px-6 md:px-12 lg:px-24 bg-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-[#003366] tracking-tight">
            About Kodetri Technologies
          </h2>

          <div className="space-y-4 text-gray-700 leading-relaxed text-lg">
            <p>
              <span className="font-bold text-[#003366]">
                Kodetri Technologies
              </span>{" "}
              is a professional Indian IT services company founded in 2025,
              providing innovative and reliable digital solutions for startups,
              SMEs, and enterprises. We specialize in{" "}
              <strong>
                web development, mobile app development, UI/UX design
              </strong>
              , and <strong>custom software solutions</strong> using modern
              technologies like React, Next.js, Node.js, and cloud platforms.
            </p>
            <p>
              At Kodetri, we turn ideas into high-quality digital products that
              are <strong>scalable, secure, and user-friendly</strong>. Our
              mission is to help businesses strengthen their online presence,
              streamline operations, and achieve sustainable growth through
              cutting-edge technology.
            </p>
            <p>
              Partner with Kodetri Technologies to get a dedicated team of
              experts committed to delivering{" "}
              <strong>
                enterprise-grade applications, responsive websites
              </strong>
              , and <strong>mobile solutions</strong> tailored to your unique
              business requirements.
            </p>
          </div>

          <div className="pt-4">
            <Link href="/contact">
              <button className="bg-[#003366] text-white px-8 py-3 rounded-md font-semibold hover:bg-cyan-600 transition-all duration-300 shadow-lg">
                Get a Free Quote
              </button>
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="relative z-10 rounded-xl overflow-hidden shadow-2xl border-l-8 border-[#003366]">
            <Image
              src="/img/aboutus.jpg"
              alt="Kodetri Technologies Team at Work"
              width={600}
              height={400}
              className="object-cover"
            />
          </div>

          <div className="absolute -bottom-10 -left-10 z-20 hidden md:block w-64 h-48 rounded-lg overflow-hidden border-4 border-white shadow-xl">
            <Image
              src="/img/about us.png"
              alt="Custom Software Development by Kodetri"
              width={300}
              height={200}
              className="object-cover h-full w-full"
            />
          </div>

          <div className="absolute top-10 right-10 -z-10 w-full h-full border-2 border-cyan-100 rounded-xl translate-x-4 translate-y-4"></div>
        </div>
      </div>
    </section>
  );
};

export default AboutCompany;
