import React from 'react';
import Image from 'next/image';

interface CommonBannerProps {
  title: string;
  tag?: string;
  imageUrl?: string;
  lineColor?: string;
  subtitle?: string;
  height?: string;
  headingLevel?: "h1" | "h2";
}

const CommonBanner = ({
  title,
  tag,
  imageUrl = "/img/banner.webp",
  lineColor = "border-[#00A8CC]",
  subtitle = "",
  height,
  headingLevel = "h1",
}: CommonBannerProps) => {
  const resolvedHeight = (!height || height === "h-[400px]" || height === "h-[450px]")
    ? "min-h-[220px] md:min-h-[260px]"
    : height;

  const HeadingTag = headingLevel;

  return (
    <div className={`relative w-full ${resolvedHeight} overflow-hidden flex items-center pt-20 pb-6 md:pt-24 md:pb-8`}>
      <Image
        src={imageUrl}
        alt=""
        fill
        priority
        sizes="100vw"
        aria-hidden="true"
        className="object-cover object-[right_top] md:object-right z-0 pointer-events-none select-none"
      />
      <div className="absolute inset-0 bg-white/70 md:hidden z-[1] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <div data-aos="fade-up" className="max-w-xl md:max-w-2xl">
          {tag && (
            <div className="flex items-center gap-2 mb-2.5">
              <span className="w-5 h-[2px] bg-[#00A8CC] inline-block" />
              <span className="text-[#00A8CC] text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
                {tag}
              </span>
            </div>
          )}
          <HeadingTag className="text-2xl md:text-3xl lg:text-4xl font-extrabold text-[#033a69] mb-3 tracking-tight">
            {title}
          </HeadingTag>
          {!tag && <div className={`banner-border w-20 md:w-24 border-t-4 ${lineColor}`} />}
          {subtitle && (
            <p className="mt-3 text-[#5A6E85] text-sm md:text-base leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommonBanner;
