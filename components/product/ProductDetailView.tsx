"use client";

import { useState } from "react";
import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { Product360Viewer } from "@/components/product/Product360Viewer";
import { categoryLabels, type Product } from "@/types/product";

type ProductDetailViewProps = {
  product: Product;
  related: Product[];
};

export function ProductDetailView({ product, related }: ProductDetailViewProps) {
  const [orderNote, setOrderNote] = useState(false);

  return (
    <article className="mx-auto flex w-full max-w-7xl flex-1 flex-col bg-white px-4 py-8 text-[#111827] sm:px-6 lg:px-8">
      <Link
        href="/"
        className="w-fit text-sm text-[#52525B] transition-colors hover:text-[#111827]"
      >
        ← Назад в каталог
      </Link>

      <div className="mt-6 flex flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white shadow-sm md:min-h-[min(760px,72vh)] md:flex-row">
        <div className="h-[45vh] min-h-[300px] border-b border-[#E4E4E7] bg-[#F8F9FA] md:h-auto md:w-[60%] md:border-r md:border-b-0">
          <Product360Viewer
            key={product.id}
            imageUrl={product.imageUrl}
            frames360={product.frames360}
            alt={product.name}
          />
        </div>

        <div className="flex min-h-0 flex-1 flex-col md:w-[40%]">
          <div className="flex-1 px-5 py-6 sm:px-7">
            <p className="text-xs tracking-[0.16em] text-[#52525B] uppercase">
              {categoryLabels[product.category]}
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-[#111827] sm:text-4xl">
              {product.name}
            </h1>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <p className="text-lg font-medium text-[#111827]">
                {product.price.toLocaleString("ru-RU")} {product.currency}
              </p>
              {product.inStock ? (
                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-medium text-[#059669]">
                  В наличии
                </span>
              ) : (
                <span className="rounded-full bg-[#F4F4F5] px-2.5 py-1 text-xs font-medium text-[#52525B]">
                  Под заказ
                </span>
              )}
            </div>
            <p className="mt-5 text-sm leading-6 text-[#52525B]">
              {product.fullDescription}
            </p>
            <dl className="mt-6 border-t border-[#E4E4E7]">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[#E4E4E7] py-3 text-sm"
                >
                  <dt className="text-[#52525B]">{spec.label}</dt>
                  <dd className="text-right text-[#111827]">{spec.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8">
              <button
                type="button"
                onClick={() => setOrderNote(true)}
                className="w-full rounded-full bg-[#111827] px-5 py-3 text-sm font-medium text-white hover:bg-[#1F2937]"
              >
                Заказать
              </button>
              {orderNote ? (
                <p className="mt-3 text-sm text-[#52525B]" role="status">
                  Форму заказа подключим в Итерации 4
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 ? (
        <section className="mt-14 pb-8">
          <h2 className="text-2xl font-semibold tracking-tight text-[#111827]">
            Ещё в каталоге
          </h2>
          <ul className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item) => (
              <li key={item.id} className="min-w-0">
                <ProductCard product={item} />
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </article>
  );
}
