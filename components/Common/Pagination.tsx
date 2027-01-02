"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";

const Pagination = ({ data }: any) => {
  const pathname = usePathname();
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

  const pageHref = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (page === 1) params.delete("page");
    else params.set("page", String(page));
    const query = params.toString();
    return query ? `${pathname}?${query}` : pathname;
  };

  const arrowClass =
    "w-12 h-12 rounded-xl flex items-center justify-center border border-gray-200 text-[#064268] transition-all duration-300";

  const arrow = (enabled: boolean, page: number, label: string, icon: React.ReactNode) =>
    enabled ? (
      <Link href={pageHref(page)} aria-label={label} className={`${arrowClass} hover:bg-[#064268] hover:text-white`}>
        {icon}
      </Link>
    ) : (
      <span aria-hidden="true" className={`${arrowClass} opacity-50 cursor-not-allowed`}>
        {icon}
      </span>
    );

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-3 mt-20">
      {arrow(hasPrevPage, prevPage, "Previous page", <ChevronLeft size={20} />)}

      <div className="flex items-center gap-2">
        {pages.map((page) => (
          <Link
            key={page}
            href={pageHref(page)}
            aria-label={`Page ${page}`}
            aria-current={currentPage === page ? "page" : undefined}
            className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm transition-all duration-300 ${currentPage === page
              ? "bg-[#064268] text-white shadow-lg shadow-[#064268]/20"
              : "bg-white border border-gray-100 text-[#064268] hover:border-[#4DB7FF] hover:text-[#4DB7FF]"
              }`}
          >
            {page}
          </Link>
        ))}
      </div>

      {arrow(hasNextPage, nextPage, "Next page", <ChevronRight size={20} />)}
    </nav>
  );
};

export default Pagination;
