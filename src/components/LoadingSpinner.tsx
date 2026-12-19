import { memo } from "react";

const DOT_DELAYS_MS = [0, 150, 300];

/** Three pulsing dots in the brand red (replaces react-spinners-kit's ImpulseSpinner). */
const LoadingSpinner = memo(() => (
  <div
    className="flex justify-center items-center min-h-[200px]"
    role="status"
    aria-label="Loading"
  >
    <div className="flex items-center gap-1.5">
      {DOT_DELAYS_MS.map((delay) => (
        <span
          key={delay}
          className="h-2.5 w-2.5 rounded-full bg-brand-700 animate-pulse"
          style={{ animationDelay: `${delay}ms` }}
        />
      ))}
    </div>
  </div>
));

LoadingSpinner.displayName = "LoadingSpinner";

export default LoadingSpinner;
