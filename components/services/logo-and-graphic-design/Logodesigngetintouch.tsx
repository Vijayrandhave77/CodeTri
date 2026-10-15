
import Link from "next/link";

const LogoGetInTouch = () => {
  return (
    <>
      <div className="relative  w-full min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `url('/img/getintouch2.webp')`,
          }}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-[2px]"></div>
        </div>

        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h2 className="text-2xl md:text-3xl font-bold text-white uppercase tracking-[0.25em] mb-6">
            Ready to Hire a Logo Designer in India?
          </h2>

          <div className="w-20 h-1 bg-[#064268] mx-auto mb-8"></div>

          <p className="text-gray-200 text-sm md:text-base mb-10 leading-relaxed font-light tracking-wide">
            You no longer need to dream big instead, live it! We provide the best logo design services to
            assist you in developing a new brand image that conveys your message and objectives.
          </p>

          <Link
            href="/contact"
            aria-label="Get in touch with Kodetri Technologies"
            className="group relative overflow-hidden bg-[#064268] text-white px-12 py-4 rounded-xl font-bold text-xs md:text-sm uppercase tracking-[0.2em] transition-all duration-300 hover:bg-[#4DB7FF] hover:shadow-[0_8px_30px_rgba(77,183,255,0.4)] hover:-translate-y-1 block max-w-max mx-auto border border-white/10"
          >
            <span className="relative z-10">Get Free Consultation Now!</span>
            <div className="absolute top-0 -inset-full h-full w-1/2 z-0 block transform -skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shine" />
          </Link>
        </div>
      </div>
    </>
  );
};
export default LogoGetInTouch;
