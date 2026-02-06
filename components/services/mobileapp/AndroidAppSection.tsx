import Image from "next/image";

const AndroidAppSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* RIGHT IMAGES */}
          <div className="lg:col-span-6 relative">
            <Image
              src="/img/android-dev-main.jpg"
              alt="Android App Development India"
              width={600}
              height={460}
              className="rounded-2xl shadow-lg object-cover w-full"
            />
            <div className="absolute -bottom-10 -right-5 w-3/5 hidden lg:block">
              <Image
                src="/img/android-interface.jpg"
                alt="Android Interface Design"
                width={420}
                height={260}
                className="rounded-2xl shadow-xl object-cover border-4 border-white"
              />
            </div>
          </div>
          {/* LEFT CONTENT */}
          <div className="lg:col-span-6">
            <h2 className="text-3xl lg:text-4xl font-bold text-[#033a69] mb-6">
              Leading Android App Development Company in India
            </h2>

            <p className="text-gray-600 mb-4 leading-relaxed">
              As a top-rated Android development agency in India, <strong>Kodetri</strong> 
              excels in creating bespoke mobile solutions for startups, global 
              enterprises, and international brands. We transform complex ideas into 
              user-centric mobile applications.
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed">
              Our seasoned developers harness <strong>cutting-edge Android technologies</strong> 
              to build secure, scalable, and robust apps. We focus on optimizing 
              performance to ensure your business experiences maximum user engagement 
              and sustainable growth.
            </p>

            <p className="text-gray-600 mb-4 leading-relaxed">
              From MVP development for new ventures to complex ecosystem integrations 
              for established firms, our services are customized to align with your 
              industry’s unique requirements and modern standards.
            </p>

            <p className="text-gray-600 leading-relaxed">
              Trust <strong>Kodetri</strong> to provide end-to-end Android application 
              services that empower your digital presence. We deliver excellence 
              that helps your business thrive in a competitive mobile landscape.
            </p>
          </div>

        

        </div>
      </div>
    </section>
  );
};

export default AndroidAppSection;