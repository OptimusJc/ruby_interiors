import { useRouter } from "next/router";

/** Plain GET form to /search, so it also works before hydration. */
export default function HeaderSearch({
  className,
  onSubmit,
}: {
  className?: string;
  onSubmit?: () => void;
}) {
  const router = useRouter();
  const current =
    router.pathname === "/search" && typeof router.query.q === "string"
      ? router.query.q
      : "";

  return (
    <form
      action="/search"
      method="get"
      role="search"
      className={className}
      onSubmit={onSubmit}
    >
      <label htmlFor="site-search" className="sr-only">
        Search products and articles
      </label>
      <input
        id="site-search"
        key={current}
        name="q"
        type="search"
        placeholder="Search products…"
        defaultValue={current}
        className="w-full rounded-full border border-gray-300 bg-white px-4 py-2 text-sm focus:border-red-700 focus:outline-none focus:ring-1 focus:ring-red-700"
      />
    </form>
  );
}
