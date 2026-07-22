"use client";

import { ProductGrid } from "./ProductGrid";
import type {
  ALL_PRODUCTS_QUERYResult,
} from "@/sanity.types";

interface ProductSectionProps {
  products: ALL_PRODUCTS_QUERYResult;
}

export function ProductSection({
  products,
}: ProductSectionProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Header with results count */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {products.length} {products.length === 1 ? "product" : "products"}{" "}
          found
        </p>
      </div>

      {/* Product Grid */}
      <main>
        <ProductGrid products={products} />
      </main>
    </div>
  );
}
