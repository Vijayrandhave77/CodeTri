"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";

const AdminPagination = ({ data }: any) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    if (!data) return null;

    const {
        page: currentPage,
        totalPages,
        hasPrevPage,
        hasNextPage,
        prevPage,
        nextPage,
    } = data;

    const changePage = (page: number | string) => {
        if (typeof page !== "number") return;
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", String(page));
        router.push(`?${params.toString()}`);
    };

    const generatePages = () => {
        if (totalPages <= 7) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }

        if (currentPage <= 4) {
            return [1, 2, 3, 4, 5, "--", totalPages];
        }

        if (currentPage >= totalPages - 3) {
            return [1, "--", totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
        }

        return [1, "--", currentPage - 1, currentPage, currentPage + 1, "--", totalPages];
    };

    const pages = generatePages();

    return (
        <div className="flex items-center justify-center">
            <div className="flex items-stretch border border-gray-200 rounded-lg overflow-hidden bg-white shadow-sm divide-x divide-gray-200">
                <button
                    disabled={!hasPrevPage}
                    onClick={() => prevPage && changePage(prevPage)}
                    className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <ChevronLeft size={16} strokeWidth={2} />
                    <span className="hidden sm:inline">Previous</span>
                </button>

                {pages.map((page, index) => (
                    <button
                        key={index}
                        disabled={page === "--"}
                        onClick={() => changePage(page)}
                        className={`px-3 sm:px-4 py-2 text-sm font-medium transition-colors ${currentPage === page
                                ? "bg-gray-100/80 text-gray-900"
                                : page === "--"
                                    ? "bg-white text-gray-400 cursor-default"
                                    : "bg-white text-gray-700 hover:bg-gray-50"
                            }`}
                    >
                        {page}
                    </button>
                ))}

                <button
                    disabled={!hasNextPage}
                    onClick={() => nextPage && changePage(nextPage)}
                    className="flex items-center gap-1.5 px-3 sm:px-4 py-2 text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight size={16} strokeWidth={2} />
                </button>
            </div>
        </div>
    );
};

export default AdminPagination;
