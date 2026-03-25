"use client";

const PostDetailSkeleton = () => {
  return (
    <div className="animate-pulse">
      {/* Banner Skeleton */}
      <div className="w-full h-[400px] bg-gray-200 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent shimmer-animation"></div>
        <div className="max-w-[1180px] mx-auto px-4 h-full flex flex-col justify-center">
          <div className="h-10 w-48 bg-gray-300 rounded-md mb-4"></div>
          <div className="h-6 w-96 bg-gray-300 rounded-md"></div>
        </div>
      </div>

      <section className="bg-[#f6f9f8] py-12 md:py-20">
        <div className="max-w-[1180px] mx-auto px-4 flex flex-col lg:flex-row gap-10">

          {/* Main Content Skeleton */}
          <div className="w-full lg:w-[760px]">
            {/* Featured Image Skeleton */}
            <div className="w-full h-[240px] md:h-[420px] bg-gray-200 rounded-[14px] mb-8"></div>

            {/* Meta Info Skeleton */}
            <div className="flex gap-4 mb-6">
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
              <div className="h-4 w-24 bg-gray-200 rounded"></div>
            </div>

            {/* Title Skeleton */}
            <div className="h-10 w-3/4 bg-gray-200 rounded mb-6"></div>
            <div className="h-10 w-1/2 bg-gray-200 rounded mb-8"></div>

            {/* Content Skeleton */}
            <div className="space-y-4">
              <div className="h-4 w-full bg-gray-200 rounded"></div>
              <div className="h-4 w-full bg-gray-200 rounded"></div>
              <div className="h-4 w-5/6 bg-gray-200 rounded"></div>
              <div className="h-20"></div> {/* Spacer */}
              <div className="h-4 w-full bg-gray-200 rounded"></div>
              <div className="h-4 w-full bg-gray-200 rounded"></div>
              <div className="h-4 w-2/3 bg-gray-200 rounded"></div>
            </div>
          </div>

          {/* Sidebar Skeleton */}
          <aside className="w-full lg:w-[360px] space-y-8">
            <div className="bg-white rounded-[24px] p-6 md:p-8 shadow-sm">
              <div className="h-8 w-32 bg-gray-200 rounded mb-8"></div>

              <div className="space-y-10">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="space-y-4">
                    <div className="w-full h-[160px] md:h-[180px] bg-gray-200 rounded-[14px]"></div>
                    <div className="h-4 w-24 bg-gray-200 rounded"></div>
                    <div className="h-6 w-full bg-gray-200 rounded"></div>
                  </div>
                ))}
              </div>
            </div>
          </aside>

        </div>
      </section>

      <style jsx>{`
        .shimmer-animation {
          animation: shimmer 2s infinite linear;
          background-size: 200% 100%;
          background-image: linear-gradient(
            to right,
            transparent 0%,
            rgba(255, 255, 255, 0.2) 50%,
            transparent 100%
          );
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </div>
  );
};

export default PostDetailSkeleton;
