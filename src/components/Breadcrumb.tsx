import { memo } from "react";
import Link from "next/link";

// Breadcrumb Component
const Breadcrumb = memo(
  ({ route, subcategory }: { route: string; subcategory?: string }) => {
    const formatBreadcrumbText = (text: string) => {
      return text
        .split("-")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    };

    const routeName = route.replace("/", "");

    return (
      <nav
        aria-label="Breadcrumb"
        className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200"
      >
        <div className="container mx-auto px-4 py-3">
          <ol className="flex items-center space-x-2 text-sm">
            <li>
              <Link
                href="/"
                className="text-gray-600 hover:text-brand-700 transition-colors flex items-center"
              >
                Products
              </Link>
            </li>

            <li className="flex items-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="w-4 h-4 text-gray-400"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </li>

            <li>
              <Link
                href={`/${routeName}`}
                className="text-gray-600 hover:text-brand-700 transition-colors capitalize"
              >
                {formatBreadcrumbText(routeName)}
              </Link>
            </li>

            {subcategory && (
              <>
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-4 h-4 text-gray-400"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.25 4.5l7.5 7.5-7.5 7.5"
                    />
                  </svg>
                </li>
                <li>
                  <span className="text-brand-700 font-semibold capitalize">
                    {formatBreadcrumbText(subcategory)}
                  </span>
                </li>
              </>
            )}
          </ol>
        </div>
      </nav>
    );
  },
);

export default Breadcrumb;

Breadcrumb.displayName = "Breadcrumb";
