import { memo } from "react";
import Image from "next/image";
import { formatItemCode } from "@/utils/utilFunctions";

const CarouselImageItem = memo(
  ({ image, onClick }: { image: any; onClick: (imageId: number) => void }) => (
    <button
      type="button"
      className="border border-blue-300 w-full rounded-lg hover:bg-gray-200 hover:shadow-lg 
                 transform transition-all duration-200 ease-in-out 
                 hover:scale-105 hover:-translate-y-1 
                 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-opacity-50
                 active:scale-95"
      onClick={() => onClick(image.id)}
    >
      <div className="overflow-hidden rounded-t-xl h-40 md:h-48 lg:h-52">
        <Image
          src={image?.attributes?.url}
          alt={String(image.id)}
          width={400}
          height={400}
          className="w-full h-full object-cover transition-transform duration-200 ease-in-out 
                     hover:scale-105"
          loading="lazy"
        />
      </div>
      <p
        className="bg-blue-50 m-2 p-2 text-xs lg:w-54 overflow-hidden text-wrap
                   transition-colors duration-200 ease-in-out"
      >
        {formatItemCode(image.attributes.name)}
      </p>
    </button>
  ),
);

CarouselImageItem.displayName = "CarouselImageItem";

export default CarouselImageItem;
