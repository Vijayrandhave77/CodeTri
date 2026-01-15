import Image from "next/image";

const IPhoneAppSection = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* LEFT CONTENT */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#064268] mb-6">
              Premier iPhone App Development Company in India
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              At <strong>Kodetri</strong>, we are a forward-thinking iOS development hub in India, 
              delivering top-tier mobile solutions to a global clientele. We specialize 
              in building distinctive, intuitive, and high-performance applications 
              by merging creative strategies with the latest Apple technologies.
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Our expert iOS developers are dedicated to crafting <strong>flawless digital experiences</strong>. 
              By utilizing advanced frameworks, we ensure your application runs smoothly 
              across the entire Apple ecosystem, providing a premium feel for every user.
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Whether you are a visionary startup or a large-scale enterprise, our 
              tailored approach ensures your app meets specific business objectives 
              while maintaining the highest quality standards.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Partner with <strong>Kodetri</strong> to elevate your brand with stunning 
              iOS applications that captivate your audience and fulfill your business 
              promises. Let’s build something exceptional together.
            </p>
          </div>

          {/* RIGHT IMAGES */}
          <div className="lg:col-span-6 relative">
            <Image
              src="/img/iphone-dev-main.jpg" 
              alt="iPhone App Development"
              width={600}
              height={460}
              className="rounded-2xl shadow-lg object-cover w-full"
            />
            <div className="absolute -bottom-10 -right-5 w-3/5 hidden lg:block">
              <Image
                src="/img/ios-ui-design.jpg"
                alt="iOS Design"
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

export default IPhoneAppSection;