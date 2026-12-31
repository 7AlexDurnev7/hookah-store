import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { connection } from "next/server";
import { ProductDetailView } from "@/components/product/ProductDetailView";
import {
  getProductBySlug,
  getRelatedProducts,
  products,
} from "@/data/products";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

async function productMetadata(slug: string): Promise<Metadata> {
  "use cache";
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Товар не найден",
    };
  }

  return {
    title: `${product.name} — HOOK`,
    description: product.shortDescription,
  };
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  return productMetadata(slug);
}

async function Connection() {
  await connection();
  return null;
}

async function ProductPageContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <ProductDetailView
      key={product.id}
      product={product}
      related={getRelatedProducts(product.slug)}
    />
  );
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    <>
      <Suspense fallback={null}>
        <Connection />
      </Suspense>
      <Suspense fallback={<ProductPageFallback />}>
        <ProductPageContent params={params} />
      </Suspense>
    </>
  );
}

function ProductPageFallback() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col bg-white px-4 py-8 sm:px-6 lg:px-8">
      <div className="h-4 w-40 rounded bg-[#F8F9FA]" />
      <div className="mt-6 h-[45vh] min-h-[300px] rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA]" />
    </div>
  );
}
