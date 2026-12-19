import type { Metadata } from "next";
import { ProductsHubView } from "@/components/ProductsHubView";

export const metadata: Metadata = {
  title: "Products — Universal ERP, PRISM & Score Board Live | IN Z",
  description:
    "Live interactive portfolio products — Universal ERP, PRISM by SRAG, and Score Board Live. Open access, ready to test.",
};

export default function ProductsPage() {
  return <ProductsHubView />;
}
