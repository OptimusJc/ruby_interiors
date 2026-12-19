import Image from "next/image";
import Link from "next/link";

import type { BlogCard } from "@/utils/fetchBlogs";

type BlogProps = Pick<BlogCard, "slug" | "title" | "description" | "url">;

const Blog = ({ slug, title, description, url }: BlogProps) => {
  return (
    <div className="min-w-0 flex-grow-0 flex-shrink-0 basis-11/12 md:mr-2 md:basis-6/12 lg:basis-5/12 lg:mr-2 xl:basis-4/12">
      <Link href={`/blogs/${slug}`}>
        <div className="hover:shadow-xl hover:shadow-black-200 my-5 lg:w-96">
          {/* blog header */}
          <div>
            <Image
              src={url}
              alt={title}
              width={300}
              height={300}
              className="w-full h-48 lg:h-60 object-cover"
            />
          </div>
          {/* blog body */}
          <div className="px-3 py-6 bg-white-100">
            <h3 className="text-md font-semibold">{title}</h3>
            {description && (
              <p className="text-sm py-2 lg:py-4">
                {description.length > 90
                  ? `${description.substring(0, 90)}...`
                  : description}
              </p>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default Blog;
