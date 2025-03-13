import { PortfolioType } from "../../utils/PropTypes";
import Image from "next/image";
import { Suspense } from "react";
import Loading from "../loading/Loading";
import useSWR from "swr";

const fetcher = async () => {
  const res = await fetch(
    "https://ruby-app-5zy29.ondigitalocean.app/api/portfolio?populate=deep",
  );
  const data = await res.json();
  return data.data.attributes.portfolioItem;
};

const Portfolio = () => {
  const { data: portfolios, isLoading, error } = useSWR("/portfolios", fetcher);

  if (isLoading) return;
  if (error)
    return (
      <div className="text-maroon-500 text-lg font-semibold text-center">
        <p>"Error Loading Portfolios!"</p>
      </div>
    );
  return (
    <div>
      <div className="pb-8 md:flex md:flex-wrap md:justify-around">
        {portfolios &&
          portfolios?.map((portfolio: any) => {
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
                      <p className="text-sm py-3">{portfolio.description}</p>
                    </div>
                  </div>
                </Suspense>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default Portfolio;
