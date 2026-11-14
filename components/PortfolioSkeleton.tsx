import React from "react";

export default function PortfolioSkeleton() {
  return (
    <section className="py-10 lg:py-14 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Skeleton */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div className="space-y-2 max-w-xl w-full">
            <div className="h-9 w-48 bg-slate-200 rounded-lg animate-pulse" />
            <div className="h-4 w-80 max-w-full bg-slate-200 rounded animate-pulse" />
          </div>
          <div className="h-10 w-36 bg-slate-200 rounded-xl animate-pulse self-start sm:self-auto" />
        </div>

        {/* Cards Grid Skeleton */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="bg-white rounded-2xl overflow-hidden border border-slate-200/80 shadow-sm flex flex-col"
            >
              {/* Top bar mockup */}
              <div className="h-9 bg-slate-100 border-b border-slate-100 animate-pulse" />
              {/* Image box */}
              <div className="aspect-[16/10] bg-slate-200 animate-pulse" />
              {/* Body */}
              <div className="p-6 space-y-3 flex-grow">
                <div className="h-5 w-28 bg-slate-200 rounded animate-pulse" />
                <div className="h-6 w-3/4 bg-slate-200 rounded animate-pulse" />
                <div className="h-4 w-full bg-slate-100 rounded animate-pulse" />
                <div className="h-4 w-5/6 bg-slate-100 rounded animate-pulse" />
                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <div className="h-5 w-24 bg-slate-100 rounded animate-pulse" />
                  <div className="h-8 w-8 rounded-full bg-slate-200 animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
