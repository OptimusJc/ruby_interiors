import type { GetServerSideProps } from "next";
import StoreCategoryPage from "@/components/store/StoreCategoryPage";
import {
  getCategoryPageProps,
  type CategoryPageProps,
} from "@/components/store/categoryPageProps";

export default function WindowBlindsPage({ fallback }: CategoryPageProps) {
  return (
    <StoreCategoryPage
      fallback={fallback}
      categorySlug="window-blinds"
      route="/window-blinds"
      title="Window Blinds"
    />
  );
}

export const getServerSideProps: GetServerSideProps<CategoryPageProps> = (context) =>
  getCategoryPageProps(context, "window-blinds");
