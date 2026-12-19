import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/utils/classname";

/**
 * The site's one button style. Use it for <button>, and for links through
 * `asChild` or `buttonVariants()`; see components/button/Button for links.
 *
 * - default: solid brand (main action, e.g. Request Quote)
 * - outline: brand outline (second action next to a default button)
 * - secondary: neutral bordered (quiet actions, e.g. filters, "Load more")
 * - ghost / link: no box
 * - inverse: white, for use on brand or photo backgrounds
 */
const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-brand-700 text-white hover:bg-brand-800 active:bg-brand-900",
        outline:
          "border border-brand-700 bg-transparent text-brand-700 hover:bg-brand-700 hover:text-white",
        secondary:
          "border border-gray-200 bg-white text-gray-900 hover:border-gray-300 hover:bg-gray-50",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        ghost: "text-gray-700 hover:bg-brand-50 hover:text-brand-700",
        link: "text-brand-700 underline-offset-4 hover:text-brand-800 hover:underline",
        inverse: "bg-white text-brand-700 hover:bg-brand-50",
      },
      size: {
        default: "h-11 px-5",
        sm: "h-9 px-3",
        lg: "h-12 px-6 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
