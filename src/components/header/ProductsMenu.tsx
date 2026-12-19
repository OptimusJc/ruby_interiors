import Link from "next/link";
import useCategories from "@/hooks/useCategories";
import { FALLBACK_CATEGORIES, categoryHref } from "@/utils/categories";

type MenuItem = { name: string; slug: string };
type MenuGroup = { title: string; items: MenuItem[] };

/** How product types are grouped in the menu. */
const GROUPS: { title: string; slugs: string[] }[] = [
  {
    title: "Wall Coverings",
    slugs: [
      "wallpapers",
      "wall-murals",
      "fluted-panels",
      "contact-papers",
      "flatboards",
    ],
  },
  { title: "Window Treatment", slugs: ["window-blinds", "window-films"] },
  { title: "Flooring", slugs: ["carpets"] },
];

/**
 * Major product types only (no sub-categories), grouped as before. Names come
 * from the API when available; a type that is not in GROUPS (e.g. a new CMS
 * category) is listed under "More" so it still gets a link.
 */
export function useMenuGroups(): MenuGroup[] {
  const { categories } = useCategories();
  const types: MenuItem[] =
    categories.length > 0
      ? categories.map((c) => ({ name: c.name, slug: c.slug }))
      : FALLBACK_CATEGORIES;

  const bySlug = new Map(types.map((t) => [t.slug, t]));
  const used = new Set<string>();

  const groups: MenuGroup[] = GROUPS.map((group) => ({
    title: group.title,
    items: group.slugs.flatMap((slug) => {
      const item = bySlug.get(slug);
      if (!item) return [];
      used.add(slug);
      return [item];
    }),
  }));

  const others = types.filter((t) => !used.has(t.slug));
  if (others.length > 0) groups.push({ title: "More", items: others });

  return groups.filter((group) => group.items.length > 0);
}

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
  const groups = useMenuGroups();

  return (
    <div className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 w-[640px] max-w-[90vw] bg-gradient-to-br from-gray-50 to-orange-50 rounded-xl shadow-2xl border border-gray-200 p-8 z-50 before:content-[''] before:absolute before:-top-4 before:left-0 before:right-0 before:h-4">
      <div className="columns-2 gap-x-8">
        {groups.map((group) => (
          <div key={group.title} className="mb-8 break-inside-avoid">
            <h3 className="text-red-700 font-bold text-base mb-3 pb-2 border-b-2 border-red-100">
              {group.title}
            </h3>
            <ul className="space-y-1">
              {group.items.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={categoryHref(item.slug)}
                    onClick={onNavigate}
                    className="group/item flex items-center justify-between rounded-md px-3 py-2.5 text-sm text-gray-700 hover:bg-white hover:text-red-700 hover:shadow-sm transition-all"
                  >
                    {item.name}
                    <Chevron />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Mobile list: the same groups, product types only. */
export function MobileProductsMenu({ onNavigate }: { onNavigate: () => void }) {
  const groups = useMenuGroups();

  return (
    <div className="mt-2 ml-4 space-y-2">
      {groups.map((group) => (
        <div key={group.title}>
          <p className="px-4 pt-2 text-xs font-bold uppercase tracking-wide text-red-700">
            {group.title}
          </p>
          {group.items.map((item) => (
            <Link
              key={item.slug}
              href={categoryHref(item.slug)}
              onClick={onNavigate}
              className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-700 rounded-md"
            >
              {item.name}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
