"use client";

import { ProductGrid } from "./ProductGrid";
import type {
  ALL_PRODUCTS_QUERYResult,
  PRODUCTS_BY_CATEGORY_QUERYResult,
} from "@/sanity.types";

interface ProductSectionProps {
  products: ALL_PRODUCTS_QUERYResult | PRODUCTS_BY_CATEGORY_QUERYResult;
  activeCategory?: string;
  categoryTitle?: string;
}

export function ProductSection({
  products,
  activeCategory,
  categoryTitle,
}: ProductSectionProps) {
  return (
    <div className="flex flex-col gap-6">
      {/* Header with results count + active category label */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">
            {products.length} {products.length === 1 ? "product" : "products"}{" "}
            found
          </p>
          {activeCategory && categoryTitle && (
            <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-800 dark:bg-amber-900/30 dark:text-amber-300">
              {categoryTitle}
              <a
                href="/#products"
                className="ml-1 text-amber-600 hover:text-amber-800 dark:text-amber-400 dark:hover:text-amber-200"
                aria-label="Clear category filter"
              >
                ✕
              </a>
            </span>
          )}
        </div>
      </div>

      {/* Product Grid */}
      <main>
        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-zinc-50 py-20 text-center dark:border-zinc-700 dark:bg-zinc-900">
            <p className="text-lg font-semibold text-zinc-500 dark:text-zinc-400">
              No products found
            </p>
            {activeCategory && (
              <p className="mt-2 text-sm text-zinc-400 dark:text-zinc-500">
                No products in this category yet.{" "}
                <a
                  href="/#products"
                  className="font-medium text-amber-600 underline underline-offset-2 hover:text-amber-700 dark:text-amber-400"
                >
                  View all products
                </a>
              </p>
            )}
          </div>
        ) : (
          <ProductGrid products={products} />
        )}
      </main>
    </div>
  );
}
