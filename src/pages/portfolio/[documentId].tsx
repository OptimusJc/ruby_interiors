import type { GetStaticPaths, GetStaticProps } from "next";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";
import Meta from "@/components/Meta";
import { PORTFOLIO_FALLBACK_IMAGE } from "@/components/portfolio/Portfolio";
import Requests from "@/utils/Requests";
import { FetchError, mediaUrl, serverStrapi } from "@/utils/strapi";
import type { Portfolio, StrapiOne } from "@/types/strapi";

type Props = { project: Portfolio };

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: [],
  fallback: "blocking",
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const documentId = typeof params?.documentId === "string" ? params.documentId : "";
  if (!documentId) return { notFound: true };

  try {
    const result = await serverStrapi<StrapiOne<Portfolio>>(
      Requests.portfolioByDocumentId(documentId),
    );
    if (!result.data) return { notFound: true, revalidate: 60 };
    return { props: { project: result.data }, revalidate: 600 };
  } catch (error) {
    if (error instanceof FetchError && error.status === 404) {
      return { notFound: true, revalidate: 60 };
    }
    throw error;
  }
};

export default function PortfolioProject({ project }: Props) {
  const image = mediaUrl(project.image, "large") ?? PORTFOLIO_FALLBACK_IMAGE;

  return (
    <>
      <Meta
        title={`${project.title} | Ruby Interiors Portfolio`}
        description={`${project.title}: a recent project by Ruby Interiors.`}
      />
      <Head>
        <meta property="og:image" content={image} />
        <meta property="og:title" content={project.title} />
      </Head>
      <main className="container mx-auto px-4 py-10">
        <Link href="/portfolio" className="text-sm text-gray-600 hover:text-red-700">
          &larr; All projects
        </Link>
        <h1 className="mt-4 text-3xl font-bold text-gray-900">{project.title}</h1>
        <div className="mt-6 overflow-hidden rounded-xl bg-gray-100">
          <Image
            priority
            src={image}
            alt={project.image?.alternativeText || project.title}
            width={project.image?.width ?? 1400}
            height={project.image?.height ?? 900}
            className="h-auto w-full"
          />
        </div>
        <div className="mt-8">
          <Link
            href="/quotes"
            className="rounded-lg bg-red-700 px-6 py-3 font-medium text-white transition-colors hover:bg-red-800"
          >
            Start your own project
          </Link>
        </div>
      </main>
    </>
  );
}
