"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, Minus, Plus, ShoppingBag, X } from "lucide-react";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function QuickViewModal() {
  const { quickViewProduct, setQuickViewProduct } = useStore();
  if (!quickViewProduct) return null;
  return (
    <QuickViewDialog
      key={quickViewProduct.id}
      product={quickViewProduct}
      onClose={() => setQuickViewProduct(null)}
    />
  );
}

function QuickViewDialog({
  product,
  onClose,
}: {
  product: NonNullable<ReturnType<typeof useStore>["quickViewProduct"]>;
  onClose: () => void;
}) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [qty, setQty] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    product.options[0]?.values[0]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  const price = getEffectivePrice(product);
  const wishlisted = isWishlisted(product.id);
  const mainImg = product.images[activeImage] || product.images[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#1C1917]/70 p-0 sm:p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[90dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-[#FBF9F5] border-t sm:border border-[#B89352]/50 shadow-2xl md:grid-cols-2 pb-[env(safe-area-inset-bottom)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Хаах"
          className="absolute top-4 right-4 z-10 flex h-9 w-9 items-center justify-center border border-[#E6D9CC] bg-white/95 text-[#1C1917] hover:border-[#B89352]"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="bg-[#F3ECE1]/70 p-5 sm:p-6 flex flex-col justify-between">
          <div className="aspect-square overflow-hidden bg-white">
            {mainImg && <img src={mainImg} alt={product.name} className="h-full w-full object-cover" />}
          </div>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto no-scrollbar">
              {product.images.slice(0, 6).map((img, i) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => setActiveImage(i)}
                  className={`h-14 w-14 shrink-0 overflow-hidden border ${
                    i === activeImage ? "border-[#B89352]" : "border-[#E6D9CC] opacity-75"
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-between p-5 sm:p-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B89352]">
              {product.brandName} {product.size ? `· ${product.size}` : ""}
            </p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-medium text-[#1C1917]">
              {product.name}
            </h2>
            <div className="mt-3 flex items-baseline gap-3">
              <span className="text-xl font-bold text-[#1C1917]">{formatMnt(price)}</span>
              {product.salePrice !== null && product.salePrice < product.price && (
                <>
                  <span className="text-sm text-[#7A6A58] line-through">
                    {formatMnt(product.price)}
                  </span>
                  {product.discountPercent && (
                    <span className="bg-[#B89352] px-2 py-0.5 text-[10px] font-bold text-[#1C1917]">
                      -{product.discountPercent}%
                    </span>
                  )}
                </>
              )}
            </div>

            <div className="my-4 h-px w-full bg-[#E6D9CC]" />

            <p className="text-xs sm:text-sm leading-relaxed text-[#1C1917]/80 line-clamp-4">
              {product.shortDescription}
            </p>

            {product.options.length > 0 && (
              <div className="mt-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7A6A58]">
                  {product.options[0].name}
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.options[0].values.map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setSelectedOption(val)}
                      className={`border px-3 py-1.5 text-xs ${
                        selectedOption === val
                          ? "border-[#1C1917] bg-[#1C1917] text-[#E5D2AE]"
                          : "border-[#E6D9CC] bg-white text-[#1C1917]"
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center border border-[#E6D9CC] bg-white">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Хасах"
                  className="px-3 py-3 text-[#1C1917]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-9 text-center text-sm font-semibold">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  aria-label="Нэмэх"
                  className="px-3 py-3 text-[#1C1917]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product.id, qty, selectedOption, true);
                  onClose();
                }}
                className="flex flex-1 items-center justify-center gap-2 bg-[#1C1917] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5D2AE] hover:bg-[#B89352] hover:text-[#1C1917]"
              >
                <ShoppingBag className="h-4 w-4" />
                Сагсанд нэмэх
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label="Хүслийн жагсаалт"
                className={`flex h-12 w-12 items-center justify-center border ${
                  wishlisted
                    ? "border-[#1C1917] bg-[#1C1917] text-[#E5D2AE]"
                    : "border-[#E6D9CC] bg-white text-[#1C1917]"
                }`}
              >
                <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            <Link
              href={`/products/${product.slug}`}
              onClick={onClose}
              className="block w-full border border-[#1C1917]/30 py-3 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C1917] hover:border-[#B89352]"
            >
              Дэлгэрэнгүй мэдээлэл үзэх
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
