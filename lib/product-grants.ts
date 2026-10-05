import type { ProductId } from "@/lib/products";

/** Per-product unlimited grants for specific customer emails (lowercase). */
const UNLIMITED_PRODUCT_GRANTS: Record<string, ProductId[]> = {
  "natthapat.blueee@gmail.com": ["score-board"],
};

export function hasUnlimitedProductGrant(
  email: string,
  productId: ProductId,
): boolean {
  const grants = UNLIMITED_PRODUCT_GRANTS[email.trim().toLowerCase()];
  return Boolean(grants?.includes(productId));
}
