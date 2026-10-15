"use client";

import { useRouter, usePathname } from "next/navigation";
import { FiChevronDown } from "react-icons/fi";

export type NavOption = {
    label: string;
    href: string;
};

type PageHeaderNavProps = {
    options: NavOption[];
    currentHref?: string;
};

export default function PageHeaderNav({ options, currentHref }: PageHeaderNavProps) {
    const router = useRouter();
    const pathname = usePathname();

    // Find the closest match or default to current exact pathname
    const selectedValue = currentHref || pathname;

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        router.push(e.target.value);
    };

    return (
        <div className="relative inline-block">
            <select
                value={selectedValue}
                onChange={handleChange}
                className="appearance-none bg-white border border-gray-200 hover:border-gray-300 px-4 py-2 pr-10 rounded-lg text-sm font-medium text-gray-700 cursor-pointer focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all shadow-sm"
            >
                {options.map((option) => (
                    <option key={option.href} value={option.href} className="text-sm font-medium text-gray-700">
                        {option.label}
                    </option>
                ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-gray-500">
                <FiChevronDown size={16} />
            </div>
        </div>
    );
}
