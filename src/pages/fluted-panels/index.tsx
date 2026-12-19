import type { GetServerSideProps } from "next";
import StoreCategoryPage from "@/components/store/StoreCategoryPage";
import {
  getCategoryPageProps,
  type CategoryPageProps,
} from "@/components/store/categoryPageProps";

export default function FlutedPanelsPage({ fallback }: CategoryPageProps) {
  return (
    <StoreCategoryPage
      fallback={fallback}
      categorySlug="fluted-panels"
      route="/fluted-panels"
      title="Fluted Panels"
    />
  );
}

export const getServerSideProps: GetServerSideProps<CategoryPageProps> = (context) =>
  getCategoryPageProps(context, "fluted-panels");
