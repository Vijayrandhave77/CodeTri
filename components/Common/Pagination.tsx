"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

const Pagination = ({ data }: any) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  if (!data || data.totalPages <= 1) return null;

  const {
    page: currentPage,
    totalPages,
    hasPrevPage,
    hasNextPage,
    prevPage,
    nextPage,
  } = data;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const changePage = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", String(page));
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex items-center justify-center gap-3 mt-20">
      <button
        disabled={!hasPrevPage}
        onClick={() => prevPage && changePage(prevPage)}
        className="w-12 h-12 rounded-xl flex items-center justify-center border border-gray-200 text-[#064268] hover:bg-[#064268] hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="flex items-center gap-2">
        {pages.map((page) => (
          <button
            key={page}
            onClick={() => changePage(page)}
            className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm transition-all duration-300 ${
              currentPage === page
                ? "bg-[#064268] text-white shadow-lg shadow-[#064268]/20"
                : "bg-white border border-gray-100 text-[#064268] hover:border-[#4DB7FF] hover:text-[#4DB7FF]"
            }`}
          >
            {page}
          </button>
        ))}
      </div>

      <button
        disabled={!hasNextPage}
        onClick={() => nextPage && changePage(nextPage)}
        className="w-12 h-12 rounded-xl flex items-center justify-center border border-gray-200 text-[#064268] hover:bg-[#064268] hover:text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
};

export default Pagination;
