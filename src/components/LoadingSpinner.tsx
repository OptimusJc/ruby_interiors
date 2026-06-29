import { memo } from "react";
import { ImpulseSpinner } from "react-spinners-kit";

const LoadingSpinner = memo(() => (
  <div className="flex justify-center items-center min-h-[200px]">
    <ImpulseSpinner size={30} frontColor="#9b1c21" />
  </div>
));

LoadingSpinner.displayName = "LoadingSpinner";

export default LoadingSpinner;
