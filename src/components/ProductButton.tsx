import { memo } from "react";

// Memoized components for better performance
const ProductButton = memo(
  ({
    product,
    isActive,
    onClick,
  }: {
    product: any;
    isActive: boolean;
    onClick: () => void;
  }) => (
    <li onClick={onClick}>
      <button
        className={`px-4 py-1 border-r-2 border-gray-300 focus:bg-brand-400 lg:px-6 lg:py-2 capitalize transition-colors ${
          isActive
            ? "bg-brand-400 text-white font-semibold"
            : "hover:bg-brand-100 "
        }`}
      >
        {product.attributes.subCategory}
      </button>
    </li>
  ),
);

ProductButton.displayName = "ProductButton";

export default ProductButton;
