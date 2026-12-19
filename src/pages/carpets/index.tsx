import type { GetServerSideProps } from "next";
import StoreCategoryPage from "@/components/store/StoreCategoryPage";
import {
  getCategoryPageProps,
  type CategoryPageProps,
} from "@/components/store/categoryPageProps";

export default function CarpetsPage({ fallback }: CategoryPageProps) {
  return (
    <StoreCategoryPage
      fallback={fallback}
      categorySlug="carpets"
      route="/carpets"
      title="Carpets"
    />
  );
}

export const getServerSideProps: GetServerSideProps<CategoryPageProps> = (context) =>
  getCategoryPageProps(context, "carpets");
