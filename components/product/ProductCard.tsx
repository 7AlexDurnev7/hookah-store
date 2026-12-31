"use client";

import { useRef } from "react";
import type { PointerEvent } from "react";
import Link from "next/link";
import { categoryLabels, type Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
};

function allowsHoverZoom(event: PointerEvent<HTMLElement>) {
  return (
    event.pointerType === "mouse" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

export function ProductCard({ product }: ProductCardProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const has360 = product.frames360.length > 1;

  function resetZoom() {
    const image = imageRef.current;
    if (!image) {
      return;
    }

    image.style.transform = "scale(1)";
  }

  function zoomTo(event: PointerEvent<HTMLDivElement>) {
    const image = imageRef.current;
    if (!image || !allowsHoverZoom(event)) {
      resetZoom();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return;
    }

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    image.style.transformOrigin = `${x}% ${y}%`;
    image.style.transform = "scale(1.8)";
  }

  return (
    <Link
      href={`/products/${product.slug}`}
      className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-[#E4E4E7] bg-white text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-28px_rgba(17,24,39,0.45)]"
    >
      <div
        className="relative aspect-square overflow-hidden bg-[#F8F9FA]"
        onPointerEnter={zoomTo}
        onPointerMove={zoomTo}
        onPointerLeave={resetZoom}
        onPointerCancel={resetZoom}
      >
        {/* SVG data-URIs and local WebP frames should bypass the image optimizer. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={imageRef}
          src={product.imageUrl}
          alt={product.name}
          width={800}
          height={800}
          draggable={false}
          onDragStart={(event) => event.preventDefault()}
          className="h-full w-full object-cover select-none transition-transform duration-300 ease-out"
        />
        {has360 ? (
          <span className="absolute top-3 right-3 rounded-full border border-[#E4E4E7] bg-white/85 px-2.5 py-1 text-xs font-medium text-[#111827] backdrop-blur-sm">
            360°
          </span>
        ) : null}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs tracking-[0.16em] text-[#52525B] uppercase">
          {categoryLabels[product.category]}
        </p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#111827]">
          {product.name}
        </h2>
        <p className="mt-2 text-sm leading-6 text-[#52525B]">
          {product.shortDescription}
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-5 text-sm">
          <span className="font-medium text-[#111827]">
            {product.price.toLocaleString("ru-RU")} {product.currency}
          </span>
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
      </div>
    </Link>
  );
}
