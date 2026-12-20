import Image from "next/image";
import Link from "next/link";
import useSWR from "swr";
import LoadingSpinner from "../LoadingSpinner";
import Requests from "@/utils/Requests";
import { PLACEHOLDER_IMAGE, mediaUrl, strapiFetcher } from "@/utils/strapi";
import type { Portfolio as PortfolioItem, StrapiList } from "@/types/strapi";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/SectionHeader";

export function PortfolioCard({
  project,
  priority = false,
}: {
  project: PortfolioItem;
  priority?: boolean;
}) {
  const url = mediaUrl(project.image, "medium") ?? PLACEHOLDER_IMAGE;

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
        className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-36 lg:h-64"
      />
      <span className="absolute inset-0 bg-black opacity-40 transition-opacity group-hover:opacity-50" />
      <h4 className="absolute px-4 text-center text-base font-bold text-white xl:text-xl">
        {project.title}
      </h4>
    </Link>
  );
}

const HOME_LIMIT = 6;

/** Project tile of the home page: photo with its title over a dark fade. */
function ProjectTile({ project, priority }: { project: PortfolioItem; priority: boolean }) {
  const url = mediaUrl(project.image, "medium") ?? PLACEHOLDER_IMAGE;

  return (
    <Link
      href={`/portfolio/${project.documentId}`}
      className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-gray-100"
    >
      <Image
        src={url}
        alt={project.image?.alternativeText || ""}
        fill
        priority={priority}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-gray-950/75 via-gray-950/10 to-transparent"
      />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
        <span className="text-balance text-base font-semibold text-white">{project.title}</span>
        <ArrowUpRight
          className="h-5 w-5 shrink-0 text-white transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          aria-hidden
        />
      </span>
    </Link>
  );
}

/** Home-page section of the latest projects. Hidden if there are none. */
const Portfolio = () => {
  const { data, error, isLoading } = useSWR<StrapiList<PortfolioItem>>(
    Requests.fetchPortfolios,
    strapiFetcher,
  );
  const projects = (data?.data ?? []).slice(0, HOME_LIMIT);

  if (!error && !isLoading && projects.length === 0) return null;

  return (
    <section aria-labelledby="recent-projects" className="container flex flex-col gap-8">
      <SectionHeader
        id="recent-projects"
        eyebrow="Portfolio"
        title="Recent Projects"
        lead="Homes, offices and commercial spaces we have fitted across Kenya."
        action={{ href: "/portfolio", label: "View all projects" }}
      />
      {error ? (
        <p className="text-sm font-semibold text-brand-700">Error loading projects.</p>
      ) : isLoading && !data ? (
        <LoadingSpinner />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectTile key={project.documentId} project={project} priority={index < 3} />
          ))}
        </div>
      )}
    </section>
  );
};

export default Portfolio;
