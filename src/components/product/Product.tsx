import Image from "next/image";
import Link from "next/link";

type ProductType<T> = {
  key: T;
  url: any;
  title: string;
  description: string;
};

function Product<T>({ key, url, title, description }: ProductType<T>) {
  return (
    <Link href="window-blinds" className="mt-6 md:w-52 lg:w-80 xl:w-96">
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
