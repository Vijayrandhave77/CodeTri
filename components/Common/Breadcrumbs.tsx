"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, Home } from "lucide-react";

const Breadcrumbs = () => {
  const pathname = usePathname();
  const cleanPath = (pathname || "").replace(/\/index$/, "");
  const pathParts = cleanPath.split("/").filter((part) => part !== "" && part !== "index");

  if (
    pathParts.length === 0 ||
    pathname === "/" ||
    pathname === "/index" ||
    pathname.startsWith("/admin")
  ) {
    return null;
  }

  const breadcrumbListSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.kodetri.com",
      },
      ...pathParts.map((part, index) => {
        const href = `https://www.kodetri.com/${pathParts.slice(0, index + 1).join("/")}`;
        const label = part
          .split("-")
          .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
          .join(" ");
        return {
          "@type": "ListItem",
          "position": index + 2,
          "name": label,
          "item": href,
        };
      }),
    ],
  };

  const hasInlineBreadcrumbSchema =
    pathname.startsWith("/about") ||
    pathname.startsWith("/blog") ||
    pathname.startsWith("/news") ||
    pathname.startsWith("/case-studies") ||
    pathname.startsWith("/portfolio") ||
    pathname.startsWith("/privacy-policy") ||
    pathname.startsWith("/terms-&-condition") ||
    pathname.startsWith("/refund-&-return-policy");

  return (
    <>
      {!hasInlineBreadcrumbSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbListSchema) }}
        />
      )}
      <nav aria-label="Breadcrumb" className="bg-[#f8faf9] py-3 px-6 border-b border-gray-100">
        <ol className="flex items-center space-x-2 text-sm text-gray-500 max-w-7xl mx-auto">
          <li className="flex items-center">
            <Link href="/" className="hover:text-blue-600 transition-colors flex items-center gap-1.5">
              <Home size={14} />
              <span>Home</span>
            </Link>
          </li>

          {pathParts.map((part, index) => {
            const href = `/${pathParts.slice(0, index + 1).join("/")}`;
            const isLast = index === pathParts.length - 1;
            const label = part
              .split("-")
              .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
              .join(" ");

            return (
              <li key={index} className="flex items-center">
                <ChevronRight size={14} className="mx-1 text-gray-400" />
                {isLast ? (
                  <span className="font-semibold text-blue-600 truncate max-w-[200px]" aria-current="page">
                    {label}
                  </span>
                ) : (
                  <Link href={href} className="hover:text-blue-600 transition-colors">
                    {label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
};

export default Breadcrumbs;
