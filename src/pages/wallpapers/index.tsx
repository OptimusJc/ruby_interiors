import type { GetServerSideProps } from "next";
import StoreCategoryPage from "@/components/store/StoreCategoryPage";
import {
  getCategoryPageProps,
  type CategoryPageProps,
} from "@/components/store/categoryPageProps";

export default function WallpapersPage({ fallback }: CategoryPageProps) {
  return (
    <StoreCategoryPage
      fallback={fallback}
      categorySlug="wallpapers"
      route="/wallpapers"
      title="Wallpapers"
    />
  );
}

export const getServerSideProps: GetServerSideProps<CategoryPageProps> = (context) =>
  getCategoryPageProps(context, "wallpapers");
