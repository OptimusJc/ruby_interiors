import Link from "next/link";
import type { ComponentProps } from "react";
import type { VariantProps } from "class-variance-authority";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/classname";

type ButtonLinkProps = Omit<ComponentProps<typeof Link>, "href"> &
  VariantProps<typeof buttonVariants> & {
    url: string;
    /** Label; children work too. */
    title?: string;
  };

/** A link styled as a button; same variants as components/ui/button. */
export default function Button({
  url,
  title,
  variant,
  size,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link href={url} className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children ?? title}
    </Link>
  );
}
