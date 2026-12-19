import type { MouseEventHandler } from "react";

type CarouselArrowProps = {
  direction: "left" | "right";
  /** Injected by react-multi-carousel. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Also injected by react-multi-carousel; accepted here so they never reach the DOM. */
  rtl?: boolean;
  carouselState?: unknown;
};

const POSITION = {
  left: "left-0 -translate-x-4",
  right: "right-0 translate-x-4",
};

const PATH = {
  left: "M15 19l-7-7 7-7",
  right: "M9 5l7 7-7 7",
};

/** Custom arrow for react-multi-carousel's customLeftArrow / customRightArrow. */
export default function CarouselArrow({ direction, onClick }: CarouselArrowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "left" ? "Previous" : "Next"}
      className={`absolute ${POSITION[direction]} top-1/2 -translate-y-1/2
                  bg-gray-200/30 shadow-lg rounded-full p-4 z-10
                  hover:bg-brand-700/10 hover:shadow-lg
                  transition-all duration-200 group border border-gray-300`}
    >
      <svg
        className="w-5 h-5 text-gray-600 group-hover:text-brand-700 transition-colors duration-200"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d={PATH[direction]}
        />
      </svg>
    </button>
  );
}
