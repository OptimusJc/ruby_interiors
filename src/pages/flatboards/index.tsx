import type { GetServerSideProps } from "next";
import StoreCategoryPage from "@/components/store/StoreCategoryPage";
import {
  getCategoryPageProps,
  type CategoryPageProps,
} from "@/components/store/categoryPageProps";

export default function FlatboardsPage({ fallback }: CategoryPageProps) {
  return (
    <StoreCategoryPage
      fallback={fallback}
      categorySlug="flatboards"
      route="/flatboards"
      title="Flatboards"
    />
  );
}

export const getServerSideProps: GetServerSideProps<CategoryPageProps> = (context) =>
  getCategoryPageProps(context, "flatboards");
