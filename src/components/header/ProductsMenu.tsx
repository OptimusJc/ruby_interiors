import Link from "next/link";
import useCategories from "@/hooks/useCategories";
import {
  FALLBACK_CATEGORIES,
  categoryHref,
  subCategoryHref,
} from "@/utils/categories";

type MenuCategory = {
  name: string;
  slug: string;
  children: { name: string; slug: string }[];
};

/** Product types with their sub-categories; static list if the API is down. */
export function useMenuCategories(): MenuCategory[] {
  const { categories } = useCategories();

  if (categories.length === 0) {
    return FALLBACK_CATEGORIES.map((c) => ({ ...c, children: [] }));
  }

  return categories.map((c) => ({
    name: c.name,
    slug: c.slug,
    children: (c.children ?? []).map((child) => ({
      name: child.name,
      slug: child.slug,
    })),
  }));
}

const MAX_SUBCATEGORIES = 6;

const Chevron = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2}
    stroke="currentColor"
    className="w-4 h-4 text-gray-400 group-hover/item:text-red-700 group-hover/item:translate-x-1 transition-all"
  >
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
  </svg>
);

/** Desktop mega menu panel. */
export function DesktopProductsMenu({ onNavigate }: { onNavigate: () => void }) {
  const categories = useMenuCategories();

  return (
    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 w-[860px] max-w-[90vw] bg-gradient-to-br from-gray-50 to-orange-50 rounded-xl shadow-2xl border border-gray-200 p-8 z-50 before:content-[''] before:absolute before:-top-4 before:left-0 before:right-0 before:h-4">
      <div className="grid grid-cols-4 gap-x-8 gap-y-8">
        {categories.map((category) => {
          const visible = category.children.slice(0, MAX_SUBCATEGORIES);
          const hiddenCount = category.children.length - visible.length;

          return (
            <div key={category.slug}>
              <Link
                href={categoryHref(category.slug)}
                onClick={onNavigate}
                className="group/item flex items-center justify-between text-red-700 font-bold text-base mb-3 pb-2 border-b-2 border-red-100 hover:text-red-800"
              >
                {category.name}
                <Chevron />
              </Link>
              <ul className="space-y-0.5">
                {visible.map((child) => (
                  <li key={child.slug}>
                    <Link
                      href={subCategoryHref(category.slug, child.slug)}
                      onClick={onNavigate}
                      className="block rounded-md px-2 py-1.5 text-sm text-gray-700 hover:bg-white hover:text-red-700 hover:shadow-sm transition-all"
                    >
                      {child.name}
                    </Link>
                  </li>
                ))}
                {hiddenCount > 0 && (
                  <li>
                    <Link
                      href={categoryHref(category.slug)}
                      onClick={onNavigate}
                      className="block px-2 py-1.5 text-xs font-medium text-gray-500 hover:text-red-700"
                    >
                      +{hiddenCount} more
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Mobile list: each product type followed by its sub-categories. */
export function MobileProductsMenu({ onNavigate }: { onNavigate: () => void }) {
  const categories = useMenuCategories();

  return (
    <div className="mt-2 ml-4 space-y-1">
      {categories.map((category, index) => (
        <div key={category.slug}>
          <Link
            href={categoryHref(category.slug)}
            onClick={onNavigate}
            className={`block px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 rounded-md ${
              index > 0 ? "mt-2" : ""
            }`}
          >
            {category.name}
          </Link>
          {category.children.map((child) => (
            <Link
              key={child.slug}
              href={subCategoryHref(category.slug, child.slug)}
              onClick={onNavigate}
              className="block px-8 py-1.5 text-sm text-gray-600 hover:bg-red-50 hover:text-red-700 rounded-md"
            >
              {child.name}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
