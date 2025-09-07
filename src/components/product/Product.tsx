import Image from "next/image";
import Link from "next/link";

type ProductType<T> = {
  key: T;
  href: string;
  url: any;
  title: string;
  description: string;
};

function Product<T>({ key, href, url, title, description }: ProductType<T>) {
  return (
    <Link
      href={`/${href}`}
      className="border border-gray-300 mt-6 md:w-52 lg:w-80 xl:w-96 hover:shadow-xl"
    >
      <div>
        {/* card head  */}

        <Image
          src={url}
          width={400}
          height={400}
          className="h-56 md:h-36 lg:h-64"
          alt="product item"
        />

        {/* card body */}
        <div className="my-4">
          <h4 className="font-medium text-xl text-maroon-500">{title}</h4>
          <p className="text-sm py-3">{description}</p>
        </div>
      </div>
    </Link>
  );
}

export default Product;
