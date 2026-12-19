import Image from "next/image";
import Link from "next/link";
import useSWR from "swr";
import LoadingSpinner from "../LoadingSpinner";
import Requests from "@/utils/Requests";
import { mediaUrl, strapiFetcher } from "@/utils/strapi";
import type { Portfolio as PortfolioItem, StrapiList } from "@/types/strapi";

export const PORTFOLIO_FALLBACK_IMAGE = "/desktop_hero.webp";

export function PortfolioCard({
  project,
  priority = false,
}: {
  project: PortfolioItem;
  priority?: boolean;
}) {
  const url = mediaUrl(project.image, "medium") ?? PORTFOLIO_FALLBACK_IMAGE;

  return (
    <Link
      href={`/portfolio/${project.documentId}`}
      className="group relative my-4 flex items-center justify-center overflow-hidden md:w-56 lg:w-80 xl:w-96"
    >
      <Image
        src={url}
        alt={project.image?.alternativeText || project.title}
        width={400}
        height={300}
        priority={priority}
        className="h-56 w-full object-cover transition-transform duration-300 group-hover:scale-105 md:h-36 lg:h-64"
      />
      <span className="absolute inset-0 bg-black-100 opacity-40 transition-opacity group-hover:opacity-50" />
      <h4 className="absolute px-4 text-center text-base font-bold text-white-100 xl:text-xl">
        {project.title}
      </h4>
    </Link>
  );
}

const HOME_LIMIT = 6;

/** Home-page strip of the latest projects. */
const Portfolio = () => {
  const { data, error, isLoading } = useSWR<StrapiList<PortfolioItem>>(
    Requests.fetchPortfolios,
    strapiFetcher,
  );
  const projects = (data?.data ?? []).slice(0, HOME_LIMIT);

  if (error) {
    return (
      <div className="text-maroon-500 text-lg font-semibold text-center">
        <p>Error loading portfolios.</p>
      </div>
    );
  }

  if (isLoading && !data) return <LoadingSpinner />;
  if (projects.length === 0) return null;

  return (
    <div>
      <div className="pb-4 md:flex md:flex-wrap md:justify-around">
        {projects.map((project, index) => (
          <PortfolioCard key={project.documentId} project={project} priority={index < 3} />
        ))}
      </div>
      <div className="pb-8 text-center">
        <Link
          href="/portfolio"
          className="font-medium capitalize rounded-sm p-3 text-sm bg-maroon-500 text-white-100"
        >
          View all projects
        </Link>
      </div>
    </div>
  );
};

export default Portfolio;
