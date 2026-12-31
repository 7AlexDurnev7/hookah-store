import { categoryLabels, products } from "@/data/products";

export default function Home() {
  return (
    <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-12 bg-white px-6 py-16 text-[#111827]">
      <header className="max-w-2xl">
        <p className="text-xs tracking-[0.24em] text-[#52525B] uppercase">
          Light Studio
        </p>
        <h1 className="mt-4 text-5xl font-semibold tracking-tight text-[#111827]">
          HOOK
        </h1>
        <p className="mt-4 text-lg leading-8 text-[#52525B]">
          Премиальная витрина кальянов и комплектующих. Ниже — тестовый список
          каталога, пока собираются секции лендинга.
        </p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2">
        {products.map((product) => (
          <li
            key={product.id}
            className="overflow-hidden rounded-2xl border border-[#E4E4E7] bg-[#F8F9FA] shadow-sm"
          >
            <img
              src={product.imageUrl}
              alt=""
              width={800}
              height={800}
              className="aspect-square w-full object-cover"
            />
            <div className="p-5">
              <p className="text-xs tracking-[0.16em] text-[#52525B] uppercase">
                {categoryLabels[product.category]}
              </p>
              <h2 className="mt-2 text-xl font-semibold tracking-tight text-[#111827]">
                {product.name}
              </h2>
              <p className="mt-2 text-sm leading-6 text-[#52525B]">
                {product.shortDescription}
              </p>
              <div className="mt-5 flex items-center justify-between text-sm">
                <span className="text-[#111827]">
                  {product.price.toLocaleString("ru-RU")} {product.currency}
                </span>
                <span
                  className={
                    product.inStock
                      ? "rounded-full bg-[#ECFDF5] px-2.5 py-1 text-xs font-medium text-[#059669]"
                      : "text-[#52525B]"
                  }
                >
                  {product.inStock ? "В наличии" : "Нет в наличии"}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
