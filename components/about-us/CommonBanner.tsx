import React from 'react';

const CommonBanner = ({
  title,
  imageUrl,
  lineColor,
  subtitle = "",
  height,
}: any) => {
  return (
    <div className={`relative w-full ${height} overflow-hidden flex items-center pt-16 md:pt-32`} >

      <div
        className="absolute inset-0 z-0"
        style={{
          top: 75,
          backgroundImage: `url(${imageUrl})`,
          backgroundPosition: 'right center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover'

        }}
      >


      </div>


      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <div className="max-w-lg pb-16 md:pb-0">
          <h1 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">
            {title}
          </h1>


          <div className={`banner-border w-24 border-t-4 ${lineColor}`}></div>

          <p className="mt-4 text-gray-600 text-sm md:text-lg pr-4 md:pr-0">
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
};

export default CommonBanner;