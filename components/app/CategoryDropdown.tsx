"use client";

import type { ALL_CATEGORIES_QUERYResult } from "@/sanity.types";

interface CategoryDropdownProps {
  categories: ALL_CATEGORIES_QUERYResult;
  activeCategory?: string;
}

export function CategoryDropdown({
  categories,
  activeCategory,
}: CategoryDropdownProps) {
  return (
    <div className="block sm:hidden">
      <label htmlFor="category-select" className="sr-only">
        Filter by category
      </label>
      <select
        id="category-select"
        defaultValue={activeCategory ?? ""}
        onChange={(e) => {
          const val = e.target.value;
          window.location.href = val ? `/?category=${val}#products` : "/#products";
        }}
        className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-medium text-zinc-800 shadow-sm focus:outline-none focus:ring-2 focus:ring-amber-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
      >
        <option value="">All Products</option>
        {categories.map((cat) => (
          <option key={cat._id} value={cat.slug ?? ""}>
            {cat.title}
          </option>
        ))}
      </select>
    </div>
  );
}
