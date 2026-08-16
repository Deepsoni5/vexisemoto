"use client";

import Link from "next/link";
import type { ALL_CATEGORIES_QUERYResult } from "@/sanity.types";

interface CategoryTilesProps {
  categories: ALL_CATEGORIES_QUERYResult;
  activeCategory?: string;
  countMap?: Record<string, number>;
  totalCount?: number;
}

export function CategoryTiles({
  categories,
  activeCategory,
  countMap = {},
  totalCount = 0,
}: CategoryTilesProps) {
  const isAllActive = !activeCategory;

  return (
    <div className="flex flex-wrap gap-2 py-2">
      {/* All pill */}
      <Link
        href="/#products"
        className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-150 ${
          isAllActive
            ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
            : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600"
        }`}
      >
        All
        {totalCount > 0 && (
          <span
            className={`rounded-full px-1.5 py-0.5 text-xs font-bold tabular-nums ${
              isAllActive
                ? "bg-amber-500 text-white"
                : "bg-zinc-100 text-zinc-500 dark:bg-zinc-700 dark:text-zinc-400"
            }`}
          >
            {totalCount}
          </span>
        )}
      </Link>

      {/* Category pills */}
      {categories.map((category) => {
        const isActive = activeCategory === category.slug;
        const count = category.slug ? (countMap[category.slug] ?? 0) : 0;

        return (
          <Link
            key={category._id}
            href={`/?category=${category.slug}#products`}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-150 ${
              isActive
                ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-50 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:border-zinc-600"
            }`}
          >
            {category.title}
            {count > 0 && (
              <span
                className={`rounded-full px-1.5 py-0.5 text-xs font-bold tabular-nums ${
                  isActive
                    ? "bg-amber-500 text-white"
                    : "bg-zinc-100 text-zinc-500 dark:bg-zinc-700 dark:text-zinc-400"
                }`}
              >
                {count}
              </span>
            )}
          </Link>
        );
      })}
    </div>
  );
}
