import React from "react";

const BlogSkeleton = () => {
  return (
    <section className="p-5 pb-10">
      <div className="package-heading text-center mb-16 px-4">
        <h2 className="package-title-heading shimmer h-10 w-2/3 mx-auto rounded-lg mb-4"></h2>
        <p className="package-desc-heading shimmer h-16 w-full max-w-2xl mx-auto rounded-lg"></p>
        <span className="package-heading-line mx-auto"></span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {[1, 2, 3].map((item) => (
          <div
            key={item}
            className="bg-white shadow-md rounded-xl overflow-hidden p-5 border border-gray-100"
          >
            {/* Image Skeleton */}
            <div className="w-full h-56 rounded-lg shimmer mb-6"></div>

            {/* Content Skeleton */}
            <div className="space-y-4">
              <div className="h-7 w-3/4 shimmer rounded-md"></div>
              <div className="space-y-2">
                <div className="h-4 w-full shimmer rounded-md"></div>
                <div className="h-4 w-full shimmer rounded-md"></div>
                <div className="h-4 w-5/6 shimmer rounded-md"></div>
              </div>

              {/* Read More Link Skeleton */}
              <div className="pt-4 flex items-center gap-2">
                <div className="h-5 w-24 shimmer rounded-md"></div>
                <div className="h-4 w-4 shimmer rounded-full"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BlogSkeleton;
