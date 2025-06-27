import { PortfolioType } from "../../utils/PropTypes";
import Image from "next/image";
import { Suspense, useMemo } from "react";
import Loading from "../loading/Loading";
import useSWR from "swr";
import ErrorMessage from "../ErrorMessage";
import useFetcher from "@/hooks/useFetcher";

const Portfolio = () => {
  const swrKey = useMemo(
    () =>
      "https://ruby-app-5zy29.ondigitalocean.app/api/portfolio?populate=deep",
    [],
  );

  const {
    data: portfolios,
    isLoading,
    error,
  } = useSWR(swrKey, useFetcher, {
    revalidateOnFocus: false,
    revalidateOnReconnect: true,
    dedupingInterval: 60000, // 1 minute
  });

  if (isLoading) return;
  if (error) <ErrorMessage message="Error loading Portfolios. Try again!" />;

  return (
    <div>
      <div className="pb-8 md:flex md:flex-wrap md:justify-around">
        {portfolios &&
          portfolios?.attributes?.portfolioItem?.map(
            (portfolio: PortfolioType) => {
              return (
                <div key={portfolio.id}>
                  <Suspense
                    fallback={<Loading content="Loading portfolios..." />}
                  >
                    <div className="relative flex justify-center items-center my-4 md:w-56 lg:w-80 xl:w-96 md:text-xs lg:text-sm">
                      {/* card head  */}
                      <span className="absolute top-0 right-0 left-0 bottom-0 bg-black-100 opacity-50"></span>
                      <Image
                        src={portfolio.image.data?.attributes?.url}
                        className="h-56 md:h-36 lg:h-64"
                        alt={portfolio.image.data?.attributes?.name}
                        width={400}
                        height={300}
                        priority
                      />

                      {/* card body */}
                      <div className="absolute text-center w-64 text-white-100 md:w-56 xl:w-64">
                        <h4 className="font-bold text-base xl:text-xl">
                          {portfolio.title}
                        </h4>
                        <p className="text-sm py-3 capitalize">
                          {portfolio.description}
                        </p>
                      </div>
                    </div>
                  </Suspense>
                </div>
              );
            },
          )}
      </div>
    </div>
  );
};

export default Portfolio;
