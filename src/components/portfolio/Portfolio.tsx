import Image from "next/image";
import Link from "next/link";
import { PLACEHOLDER_IMAGE, mediaUrl } from "@/utils/strapi";
import type { Portfolio as PortfolioItem } from "@/types/strapi";

export function PortfolioCard({
  project,
  priority = false,
}: {
  project: PortfolioItem;
  priority?: boolean;
}) {
  const url = mediaUrl(project.image, "medium") ?? PLACEHOLDER_IMAGE;

  return (
    <Link
      href={`/portfolio/${project.documentId}`}
      className="group relative my-4 flex items-center justify-center overflow-hidden md:w-56 lg:w-80 xl:w-96"
    >
      <Image
        src={url}
        alt={project.image?.alternativeText || project.title}
        width={400}
        height={300}
        priority={priority}
        className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-36 lg:h-64"
      />
      <span className="absolute inset-0 bg-black opacity-40 transition-opacity group-hover:opacity-50" />
      <h4 className="absolute px-4 text-center text-base font-bold text-white xl:text-xl">
        {project.title}
      </h4>
    </Link>
  );
}
