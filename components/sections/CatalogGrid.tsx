"use client";

import { useState } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import {
  categoryLabels,
  productCategories,
  type Product,
  type ProductCategory,
} from "@/types/product";

type CatalogFilter = "all" | ProductCategory;

const filters: CatalogFilter[] = ["all", ...productCategories];

export function CatalogGrid({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<CatalogFilter>("all");
  const visible =
    filter === "all"
      ? products
      : products.filter((product) => product.category === filter);

  return (
    <section className="mt-10">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {filters.map((item) => {
          const active = item === filter;
          const label = item === "all" ? "Все" : categoryLabels[item];

          return (
            <button
              key={item}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(item)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm ${
                active
                  ? "border-[#111827] bg-[#111827] text-white"
                  : "border-[#E4E4E7] bg-[#F8F9FA] text-[#52525B] hover:text-[#111827]"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <p className="mt-10 text-sm text-[#52525B]">
          В этой категории пока нет товаров.
        </p>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visible.map((product) => (
            <li key={product.id} className="min-w-0">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
