export const runtime = "edge";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import ReactMarkdown from "react-markdown";

import { Blogs } from "../../../utils/PropTypes";

const BlogPost = () => {
  const [data, setData] = useState<any[]>([]);
  const router = useRouter();

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        "https://ruby-app-5zy29.ondigitalocean.app/api/product?populate=deep",
      );
      const rawData = await res.json();
      const results = rawData.data.attributes.products;
      setData(results);

      return results;
    };
    fetchData();
  }, []);

  const result = data
    .filter((item) => item.id !== Number(router.query.id))
    .slice(0, 4);
  const { title, description, url } = router.query;
  console.log(url);

  return (
    <div>
      <div className="container">
        {/* main wrapper */}
        <div className="my-5 md:flex md:justify-between lg:justify-around xl:justify-evenly">
          {/* card content */}
          <div className="py-2 mr-5 lg:mr-0 lg:w-full lg:max-w-2xl xl:max-w-3xl">
            <div>
              <Image
                priority
                src={`${url}`}
                alt="seconday image"
                width={600}
                height={600}
                className="h-60 object-cover lg:w-full lg:max-w-2xl lg:h-96 xl:max-w-3xl"
              />
            </div>
            {/* card body */}
            <div className="p-2 lg:max-w-2xl lg:p-4 xl:max-w-3xl xl:p-8 xl:pl-4">
              <h1 className="text-lg font-bold pb-4 text-maroon-500 lg:text-2xl">
                {title}
              </h1>
              <article className="prose text-base">
                <ReactMarkdown>{`${description}`}</ReactMarkdown>
              </article>
            </div>
          </div>
          {/* aside */}
          <div className="my-10 md:my-0">
            <h3 className="text-lg font-semibold">Recomendations</h3>
            <div className="">
              {result.map((recomendedBlog) => {
                const dateString =
                  recomendedBlog.image.data.attributes.createdAt;
                const date = new Date(dateString);

                const year = date.getFullYear();
                const month = date.getMonth() + 1; // add 1 to get 1-based month index
                const day = date.getDate();
                const hours = date.getHours();
                const minutes = date.getMinutes();
                const seconds = date.getSeconds();

                const formattedDate = `${year}-${month
                  .toString()
                  .padStart(2, "0")}-${day.toString().padStart(2, "0")} ${hours
                  .toString()
                  .padStart(2, "0")}:${minutes
                  .toString()
                  .padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;

                return (
                  <Link
                    href={{
                      pathname: `/blogs/${recomendedBlog.id}`,
                      query: {
                        title: recomendedBlog.title,
                        description: recomendedBlog.description,
                        url: recomendedBlog?.image.data.attributes.url,
                      },
                    }}
                    passHref
                    as={`/blogs/${recomendedBlog.id}`}
                    key={recomendedBlog.id}
                  >
                    {/* w-40 h-auto md:w-32 lg:w-44 xl:w-48 */}
                    <div className="hover:shadow-xl hover:shadow-black-200  my-5 md:w-64 lg:w-full lg:max-w-md lg:flex lg:justify-center lg:items-center">
                      {/* blog header */}
                      <div>
                        <Image
                          priority
                          src={recomendedBlog?.image.data.attributes.url}
                          alt="blog post image"
                          width={300}
                          height={300}
                          className="w-full h-40 object-cover md:h-32 lg:w-60"
                        />
                      </div>
                      {/* blog body */}
                      <div className="px-3 py-4 md:py-2 lg:w-52 xl:w-60 lg:py-1">
                        <h3 className="text-md text-maroon-500 font-semibold md:text-xs lg:text-sm">
                          {recomendedBlog.title}
                        </h3>

                        <p className="pt-2 text-xs flex items-center">
                          <span className="pr-2">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              fill="none"
                              viewBox="0 0 24 24"
                              strokeWidth={1.5}
                              stroke="currentColor"
                              className="w-4 h-4"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                              />
                            </svg>
                          </span>
                          <span className="text-maroon-500 xl:text-sm lowercase">
                            {formattedDate}
                          </span>
                        </p>
                        <p className="text-sm py-1 md:text-xs md:h-10 md:overflow-y-hidden lg:text-sm lg:h-12">
                          {`${recomendedBlog.description.substring(0, 100)}...`}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
              <Link
                href="/blogs"
                className="border-b-2 border-maroon-500 text-maroon-500 hover:text-white-100 hover:bg-maroon-500"
              >
                View All
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPost;
