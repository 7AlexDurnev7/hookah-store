import { CatalogGrid } from "@/components/sections/CatalogGrid";
import { products } from "@/data/products";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col bg-white px-4 py-12 text-[#111827] sm:px-6 lg:px-8">
      <header className="max-w-2xl">
        <p className="text-xs tracking-[0.22em] text-[#52525B] uppercase">
          Каталог
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-[#111827] sm:text-5xl">
          Кальяны и комплектующие
        </h1>
      </header>
      <CatalogGrid products={products} />
    </main>
  );
}
