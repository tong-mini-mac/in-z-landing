import type { Metadata } from "next";
import { ProductsHubView } from "@/components/ProductsHubView";

export const metadata: Metadata = {
  title: "Products — Universal ERP, PRISM, Score Board Live & MealRecommend AI | IN Z",
  description:
    "Live interactive portfolio products — Universal ERP, PRISM by SRAG, Score Board Live, and MealRecommend AI. Ready to test.",
};

export default function ProductsPage() {
  return <ProductsHubView />;
}
