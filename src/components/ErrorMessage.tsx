import { memo } from "react";

const ErrorMessage = memo(({ message }: { message: string }) => (
  <div className="text-maroon-500 text-lg font-semibold text-center p-8">
    {message}
  </div>
));

ErrorMessage.displayName = "ErrorMessage";
export default ErrorMessage;
