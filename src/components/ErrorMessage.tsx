import { memo } from "react";

const ErrorMessage = memo(({ message }: { message?: string }) => (
  <div className="mx-auto my-12 max-w-2xl">
    <div className="rounded-lg bg-gradient-to-br from-white via-gray-50 to-gray-100 p-10 shadow-sm">
      <div className="flex flex-col items-center text-center">
        <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-brand-50 shadow-inner">
          <span className="text-4xl">🔍</span>
        </div>

        <h2 className="text-3xl font-bold tracking-tight text-gray-900">
          Nothing here... yet!
        </h2>

        <p className="mt-4 max-w-lg text-base leading-7 text-gray-600">
          We couldn't find any products matching{" "}
          <span className="text-brand-700 italic">{message}</span>. Try exploring
          another category you might discover exactly what you're looking for.
        </p>

        <div className="mt-8 flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 text-sm text-gray-500">
          <span>✨</span>
          <span>New products are added regularly. Check back soon!</span>
        </div>
      </div>
    </div>
  </div>
));

ErrorMessage.displayName = "ErrorMessage";
export default ErrorMessage;
