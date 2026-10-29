import React from 'react';

interface CommonBannerProps {
  title: string;
  imageUrl?: string;
  lineColor?: string;
  subtitle?: string;
  height?: string;
  headingLevel?: "h1" | "h2";
}

const CommonBanner = ({
  title,
  imageUrl = "/img/banner.webp",
  lineColor = "border-[#064268]",
  subtitle = "",
  height,
  headingLevel = "h1",
}: CommonBannerProps) => {
  // If height is not provided or uses the legacy excessive 400px/450px values, use a modern compact height
  const resolvedHeight = (!height || height === "h-[400px]" || height === "h-[450px]")
    ? "min-h-[220px] md:min-h-[260px]"
    : height;

  const HeadingTag = headingLevel;

  return (
    <div className={`relative w-full ${resolvedHeight} overflow-hidden flex items-center pt-20 pb-6 md:pt-24 md:pb-8`}>
      <div
        className="absolute inset-0 z-0 bg-cover bg-[position:right_top] md:bg-[position:right_center] bg-no-repeat"
        style={{
          backgroundImage: `url(${imageUrl})`,
        }}
      />
      {/* Light gradient overlay on mobile for guaranteed legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/40 to-transparent md:hidden z-[1] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent md:hidden z-[1] pointer-events-none" />

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <div data-aos="fade-up" className="max-w-xl md:max-w-2xl">
          <HeadingTag className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-800 mb-3">
            {title}
          </HeadingTag>
          <div className={`banner-border w-20 md:w-24 border-t-4 ${lineColor}`} />
          {subtitle && (
            <p className="mt-3 md:mt-4 text-gray-600 text-sm md:text-base leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommonBanner;
