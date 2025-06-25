import { memo } from "react";
import Image from "next/image";
import { formatItemCode } from "@/utils/utilFunctions";

const CarouselImageItem = memo(
  ({ image, onClick }: { image: any; onClick: (imageId: number) => void }) => (
    <button
      type="button"
      className="w-full h-full p-3 md:h-56 md:w-56 lg:h-60 lg:w-60 hover:bg-gray-100 hover:shadow-lg transition-colors rounded-lg"
      onClick={() => onClick(image.id)}
    >
      <Image
        src={image?.attributes?.url}
        alt={String(image.id)}
        width={400}
        height={400}
        className="h-44 object-cover rounded"
        loading="lazy"
      />
      <p className="pt-2 text-sm">{formatItemCode(image.attributes.name)}</p>
    </button>
  ),
);

CarouselImageItem.displayName = "CarouselImageItem";

export default CarouselImageItem;
