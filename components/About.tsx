import Image from "next/image";
import Link from "next/link";

export default function About() {
  return (
    <section className="relative py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative max-w-xl">
          <div className="grid grid-cols-3 gap-6">
            <div className="relative col-span-2">
              <div className="absolute -top-4 -left-4 w-full h-full bg-gradient-to-br from-[#0A2A6B] to-[#19C6E6] rounded-tl-[70px] rounded-br-[30px]" />
              <Image
                src="/images/about/about1.webp"
                alt=""
                width={600}
                height={240}
                priority
                sizes="(max-width: 1024px) 100vw, 600px"
                className="relative z-10 w-full h-[240px] object-cover rounded-tl-[60px] rounded-tr-[20px] rounded-br-[30px] rounded-bl-[20px]"
              />
            </div>

            <Image
              src="/images/about/about2.webp"
              alt=""
              width={300}
              height={240}
              sizes="300px"
              className="w-full h-[240px] object-cover rounded-tr-[60px] rounded-tl-[20px] rounded-br-[20px] rounded-bl-[20px]"
            />

            <div className="relative">
              <Image
                src="/images/about/about3.webp"
                alt=""
                width={300}
                height={190}
                sizes="300px"
                className="w-full h-[190px] object-cover rounded-bl-[60px] rounded-tl-[20px] rounded-tr-[20px] rounded-br-[20px]"
              />
            </div>

            <div className="relative col-span-2">
              <div className="absolute -bottom-4 -right-4 w-full h-full bg-gradient-to-br from-[#0A2A6B] to-[#19C6E6] rounded-br-[70px] rounded-tl-[30px]" />
              <Image
                src="/images/about/about4.webp"
                alt=""
                width={600}
                height={190}
                sizes="(max-width: 1024px) 100vw, 600px"
                className="relative z-10 w-full h-[190px] object-cover rounded-br-[60px] rounded-bl-[20px] rounded-tr-[20px] rounded-tl-[20px]"
              />
            </div>
          </div>

          <div className="absolute right-1/5 top-1/2 -translate-x-1/2 -translate-y-1/2 z-30">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <div className="absolute inset-[-6px] rounded-full border-2 border-dashed border-blue-400" />
              <div className="relative w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center">
                <span className="text-white text-lg font-bold">→</span>
              </div>
            </div>
          </div>
        </div>

        <div>
          <span className="inline-flex items-center gap-2 text-sm font-semibold bg-white px-4 py-2 rounded-full mb-4">
            ABOUT US
          </span>

          <h2 className="text-4xl lg:text-5xl font-bold leading-tight mb-6">
            Transforming <span className="text-blue-600">Ideas</span> into{" "}
            <br />
            Digital Reality
          </h2>

          <p className="text-gray-600 mb-10 max-w-xl">
            Kodetri Technologies is a modern IT services and software
            development company founded in 2025, focused on delivering reliable,
            scalable, and innovative digital solutions. We help startups, small
            businesses, and enterprises build a strong digital presence through
            technology. Our expertise includes website development, mobile app
            development, custom software solutions, and IT consulting using
            modern frameworks and industry best practices. At Kodetri
            Technologies, we transform ideas into high-quality digital products
            that are secure, performance-driven, and user-friendly. With a
            client-first approach and a commitment to clean code and scalable
            architecture, we aim to support long-term business growth and
            digital success.
          </p>

          <Link href="/about" className="bg-[#26C6DA] hover:bg-[#0F4C81] text-white px-6 py-3 rounded-lg font-semibold">
            Read More
          </Link>
        </div>
      </div>
    </section>
  );
}
