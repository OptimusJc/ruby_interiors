import Image from "next/image";
import { memo } from "react";
import { formatItemCode } from "@/utils/utilFunctions";

const CarouselItem = memo(
  ({
    product,
    onClick,
  }: {
    product: any;
    onClick: (productId: number) => void;
  }) => (
    <button
      type="button"
      className="w-full h-full py-3 md:h-56 md:w-56 lg:h-60 lg:w-60 hover:bg-gray-100 hover:shadow-lg transition-colors rounded-lg"
      onClick={() => onClick(product.id)}
    >
      <Image
        src={product?.image?.data?.attributes?.url}
        alt={String(product.id)}
        width={400}
        height={400}
        className="h-44 object-cover rounded"
        loading="lazy"
      />
      <p className="p-1 text-sm lg:w-54 overflow-hidden text-wrap">
        {formatItemCode(product.image?.data?.attributes?.name)}
      </p>
    </button>
  ),
);

CarouselItem.displayName = "CarouselItem";
export default CarouselItem;
