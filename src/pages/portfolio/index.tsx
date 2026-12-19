import useSWR from "swr";
import LoadingSpinner from "@/components/LoadingSpinner";
import Meta from "@/components/Meta";
import { PortfolioCard } from "@/components/portfolio/Portfolio";
import Requests from "@/utils/Requests";
import { strapiFetcher } from "@/utils/strapi";
import type { Portfolio, StrapiList } from "@/types/strapi";

export default function PortfolioPage() {
  const { data, error, isLoading, mutate } = useSWR<StrapiList<Portfolio>>(
    Requests.fetchPortfolios,
    strapiFetcher,
  );
  const projects = data?.data ?? [];

  return (
    <>
      <Meta
        title="Our Portfolio | Ruby Interiors"
        description="A look at recent interior projects by Ruby Interiors: wallpapers, window blinds, window films, wall murals and carpets."
      />
      <main className="container mx-auto min-h-screen px-4 py-10">
        <h1 className="text-3xl font-bold text-gray-900">Our Portfolio</h1>
        <p className="mt-3 max-w-2xl text-gray-600">
          A selection of spaces we have transformed for homes and businesses.
        </p>

        {isLoading && !data && <LoadingSpinner />}

        {error && !data && (
          <div role="alert" className="mt-8 rounded-lg border border-red-200 bg-red-50 p-6 text-center text-red-800">
            <p>We couldn&apos;t load our projects right now.</p>
            <button type="button" onClick={() => mutate()} className="mt-3 font-semibold underline">
              Try again
            </button>
          </div>
        )}

        {data && projects.length === 0 && (
          <p className="mt-8 text-gray-600">Projects will be added here soon.</p>
        )}

        {projects.length > 0 && (
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 md:justify-around">
            {projects.map((project, index) => (
              <PortfolioCard key={project.documentId} project={project} priority={index < 3} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
