import useSWR from "swr";
import SectionHeader from "@/components/SectionHeader";
import StoreImage from "@/components/store/StoreImage";
import { Skeleton } from "@/components/ui/skeleton";
import Requests from "@/utils/Requests";
import { mediaUrl, strapiFetcher } from "@/utils/strapi";
import type { Portfolio, StrapiList } from "@/types/strapi";

const PLACEHOLDER_TILES = 5;

// Rows of 2 / 3 / 5 that wrap; a short last row is centred, however many clients there are.
const tile =
  "flex h-28 w-[calc(50%-8px)] items-center justify-center rounded-lg border border-gray-200 bg-white p-5 sm:w-[calc((100%-32px)/3)] lg:w-[calc((100%-64px)/5)]";

/**
 * Home-page "Clients We've Worked With": one logo per portfolio entry in the
 * CMS (/api/portfolios), whose title is the client's name. Hidden if the list
 * is empty or fails to load.
 */
export default function Clients() {
  const { data, error, isLoading } = useSWR<StrapiList<Portfolio>>(
    Requests.fetchPortfolios,
    strapiFetcher,
  );
  const clients = (data?.data ?? []).filter((client) => client.image);

  if (error || (!isLoading && clients.length === 0)) return null;

  return (
    <section aria-labelledby="clients-title" className="container flex flex-col gap-8">
      <SectionHeader
        id="clients-title"
        title="Clients We've Worked With"
        lead="Trusted by Kenyan property developers, corporate offices, institutions and design studios."
      />
      <ul className="flex flex-wrap justify-center gap-4">
        {isLoading && !data
          ? Array.from({ length: PLACEHOLDER_TILES }, (_, i) => (
              <li key={i} className={tile} aria-hidden>
                <Skeleton className="h-10 w-3/4" />
              </li>
            ))
          : clients.map((client) => (
              <li key={client.documentId} className={tile}>
                <div className="relative h-full w-full">
                  <StoreImage
                    src={mediaUrl(client.image)}
                    alt={client.image?.alternativeText || client.title}
                    title={client.title}
                    fill
                    sizes="200px"
                    className="object-contain"
                  />
                </div>
              </li>
            ))}
      </ul>
    </section>
  );
}
