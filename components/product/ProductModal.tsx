"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { categoryLabels, type Product } from "@/types/product";
import { Product360Viewer } from "@/components/product/Product360Viewer";

type ProductModalProps = {
  product: Product | null;
  onClose: () => void;
};

export function ProductModal({ product, onClose }: ProductModalProps) {
  const onCloseRef = useRef(onClose);
  const dialogRef = useRef<HTMLDivElement>(null);
  const [noteForId, setNoteForId] = useState<string | null>(null);
  const orderNote = product !== null && noteForId === product.id;

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!product) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onCloseRef.current();
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [product]);

  function requestOrder() {
    if (!product) {
      return;
    }

    setNoteForId(product.id);
  }

  return (
    <AnimatePresence>
      {product ? (
        <motion.div
          key={product.id}
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="presentation"
        >
          <button
            type="button"
            aria-label="Закрыть"
            className="absolute inset-0 bg-[#111827]/35 backdrop-blur-sm"
            onClick={onClose}
          />
          <div className="pointer-events-none relative flex h-full items-stretch justify-center md:items-center md:p-6">
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby="product-modal-title"
              tabIndex={-1}
              className="pointer-events-auto relative flex h-full w-full flex-col overflow-hidden bg-white shadow-2xl shadow-black/10 outline-none md:h-[min(880px,92vh)] md:max-w-6xl md:rounded-2xl md:border md:border-[#E4E4E7]"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.28 }}
            >
              <button
                type="button"
                aria-label="Закрыть"
                onClick={onClose}
                className="absolute top-3 right-3 z-20 flex size-10 items-center justify-center rounded-full border border-[#E4E4E7] bg-white text-[#111827] shadow-sm hover:bg-[#F8F9FA]"
              >
                <X size={18} aria-hidden="true" />
              </button>

              <div className="flex min-h-0 flex-1 flex-col md:flex-row">
                <div className="flex h-[45vh] shrink-0 flex-col border-b border-[#E4E4E7] bg-[#F8F9FA] md:h-auto md:w-[60%] md:border-r md:border-b-0">
                  <Product360Viewer
                    key={product.id}
                    imageUrl={product.imageUrl}
                    frames360={product.frames360}
                    alt={product.name}
                  />
                </div>

                <div className="flex min-h-0 flex-1 flex-col md:w-[40%]">
                  <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-6">
                    <p className="pr-12 text-xs tracking-[0.16em] text-[#52525B] uppercase">
                      {categoryLabels[product.category]}
                    </p>
                    <h2
                      id="product-modal-title"
                      className="mt-3 text-3xl font-semibold tracking-tight text-[#111827]"
                    >
                      {product.name}
                    </h2>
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
                          <dd className="text-right text-[#111827]">
                            {spec.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <div className="mt-8 hidden md:block">
                      <OrderButton onClick={requestOrder} note={orderNote} />
                    </div>
                  </div>
                  <div className="border-t border-[#E4E4E7] bg-white px-5 py-4 md:hidden">
                    <OrderButton onClick={requestOrder} note={orderNote} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function OrderButton({
  onClick,
  note,
}: {
  onClick: () => void;
  note: boolean;
}) {
  return (
    <div>
      <button
        type="button"
        onClick={onClick}
        className="w-full rounded-full bg-[#111827] px-5 py-3 text-sm font-medium text-white hover:bg-[#1F2937]"
      >
        Заказать
      </button>
      {note ? (
        <p className="mt-3 text-sm text-[#52525B]" role="status">
          Форму заказа подключим в Итерации 4
        </p>
      ) : null}
    </div>
  );
}
