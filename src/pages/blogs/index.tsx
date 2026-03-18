export const runtime = "edge";
import { Blogs } from "@/utils/PropTypes";
import { GetStaticProps } from "next";
import Image from "next/image";
import Link from "next/link";

import secondaryImage1 from "../../../public/blogs/Ruby-Interiors Ltd.jpg";
import secondaryImage2 from "../../../public/blogs/Ruby-Interiors-Ltd-2.jpg";
import mainBlogImage from "../../../public/blogs/Verticle-Blinds-blue.jpg";
import fetchBlogs from "@/utils/fetchBlogs";

const BlogPosts: React.FC = ({ blogs }: any) => {
  return (
    <div>
      {/* intro section */}
      <div>
        <div className="container lg:mt-4">
          <div className="flex flex-col lg:flex-row lg:justify-around">
            <div className="my-4 lg:max-w-xl">
              <div className="my-2">
                <h1 className="py-1 text-2xl font-bold md:pb-4 lg:pb-5 lg:text-4xl xl:text-5xl">
                  Blogs
                </h1>
                <p className="text-sm ">
                  Ruby interiors Ltd has in operation for the past 10 years. We
                  take pride in both supply of window films, Wallpapers. Wall
                  murals, window blinds and office carpets. Within this time we
                  have built capacity and experience to undertake and deliver
                  large commercial projects. We have a team big enough to
                  deliver quality services to small scale domestic projects as
                  well.
                </p>
                <br />
                <p className="text-sm ">
                  Incorporating our products in your interiors design can help
                  you transform space in your homes or office into a functional
                  state of art. On top of offering top quality and reliable
                  products and services, we strive to provide as much
                  information you need to know.
                </p>
              </div>
              <div className="flex flex-col md:flex-row md:justify-around md:my-6">
                <Image
                  src={secondaryImage1}
                  alt="secondary image 1"
                  width={400}
                  height={400}
                  className="mb-4 h-40 w-full object-cover object-center mr-4"
                />
                <Image
                  src={secondaryImage2}
                  alt="secondary image 2"
                  width={400}
                  height={400}
                  className="h-40 w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="hidden lg:block">
              <Image
                priority
                src={mainBlogImage}
                alt="main blogs image"
                className="lg:max-w-lg"
              />
            </div>
          </div>
        </div>
      </div>

      {/* blog posts section */}
      <div className="bg-maroon-200 lg:my-12">
        <div className="container">
          {/* blogs container */}
          <div className="py-12">
            <h2 className="text-lg capitalize font-bold my-5 md:text-center md:text-xl md:max-w-xl md:mx-auto lg:text-2xl ">
              transform space in your homes or office into a functional state of
              art
            </h2>
            {/* blogs wrapper */}
            <div className="md:flex md:flex-row md:flex-wrap md:justify-around">
              {blogs.map((blog: any) => {
                return (
                  <Link
                    href={{
                      pathname: `/blogs/${blog.id}`,
                      query: {
                        title: blog.title,
                        description: blog.description,
                        url: blog.image.data.attributes.url,
                      },
                    }}
                    as={`/blogs/${blog.id}`}
                    passHref
                    key={blog.id}
                  >
                    {/* w-40 h-auto md:w-32 lg:w-44 xl:w-48 */}
                    <div className="hover:shadow-xl hover:shadow-black-200 my-5 md:w-full md:max-w-xs lg:max-w-sm">
                      {/* blog header */}
                      <div>
                        <Image
                          src={blog.image.data.attributes.url}
                          alt="blog post image"
                          width={300}
                          height={300}
                          className="w-full h-48 lg:h-60"
                        />
                      </div>
                      {/* blog body */}
                      <div className="px-3 py-6 bg-white-100">
                        <h3 className="text-md font-semibold">{blog.title}</h3>
                        <p className="text-sm py-2 lg:py-4">
                          {`${blog.description.substring(0, 90)}...`}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const getStaticProps: GetStaticProps<{ blogs: Blogs[] }> = async (
  context,
) => {
  const blogs = await fetchBlogs();

  return {
    props: {
      blogs,
    },
  };
};

export default BlogPosts;
