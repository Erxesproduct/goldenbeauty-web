"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  CreditCard,
  Heart,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
} from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";

interface ProductDetailClientProps {
  product: ProductRecord;
  relatedProducts: ProductRecord[];
}

export function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState<string | undefined>(
    product.options[0]?.values[0]
  );

  const wishlisted = isWishlisted(product.id);
  const effectivePrice = getEffectivePrice(product);
  const hasDiscount = product.salePrice !== null && product.salePrice < product.price;
  const savings = hasDiscount ? product.price - effectivePrice : 0;
  const mainImage = product.images[selectedImage] || product.images[0];

  return (
    <div className="bg-[#FBF9F5] pb-24 lg:pb-0">
      <div className="border-b border-[#E6D9CC] bg-[#F3ECE1]/50">
        <div className="mx-auto flex max-w-7xl items-center gap-1.5 px-4 py-3 text-[11px] text-[#7A6A58] sm:px-6 lg:px-8 overflow-x-auto no-scrollbar whitespace-nowrap">
          <Link href="/" className="hover:text-[#1C1917]">Нүүр</Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <Link href="/shop" className="hover:text-[#1C1917]">Дэлгүүр</Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <Link href={`/shop?brand=${product.brandSlug}`} className="hover:text-[#1C1917]">
            {product.brandName}
          </Link>
          <ChevronRight className="h-3 w-3 shrink-0" />
          <span className="text-[#1C1917] font-medium truncate">{product.name}</span>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-4 py-6 sm:py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 sm:gap-12 lg:grid-cols-12">
          {/* Gallery */}
          <div className="lg:col-span-6 space-y-3">
            <div className="group relative -mx-4 sm:mx-0 aspect-square overflow-hidden border-y sm:border border-[#E6D9CC] bg-white">
              {mainImage && (
                <img
                  src={mainImage}
                  alt={product.name}
                  className="h-full w-full object-cover transition-transform duration-700 sm:group-hover:scale-106"
                />
              )}
              {hasDiscount && product.discountPercent && (
                <span className="absolute top-3.5 left-3.5 bg-[#B89352] px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-[#1C1917]">
                  -{product.discountPercent}% Хямдрал
                </span>
              )}
              {product.images.length > 1 && (
                <span className="absolute bottom-3 right-3 bg-[#1C1917]/80 px-2.5 py-1 text-[10px] tracking-[0.18em] text-[#FBF9F5]">
                  {selectedImage + 1} / {product.images.length}
                </span>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto no-scrollbar sm:grid sm:grid-cols-5 sm:gap-3">
                {product.images.slice(0, 10).map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    className={`h-16 w-16 sm:h-auto sm:w-auto shrink-0 aspect-square overflow-hidden border ${
                      idx === selectedImage
                        ? "border-[#B89352] ring-1 ring-[#B89352]"
                        : "border-[#E6D9CC] opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.2em]">
                <Link
                  href={`/shop?brand=${product.brandSlug}`}
                  className="font-bold text-[#B89352] hover:text-[#1C1917]"
                >
                  {product.brandName}
                </Link>
                <span className="text-[#E6D9CC]">·</span>
                <span className="text-[#7A6A58]">{product.categoryName}</span>
              </div>

              <h1 className="mt-2.5 font-serif text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.1] text-[#1C1917]">
                {product.name}
              </h1>

              <div className="mt-4 flex flex-wrap items-baseline gap-3 border-b border-[#E6D9CC] pb-5">
                <span className="text-2xl sm:text-3xl font-bold text-[#1C1917]">
                  {formatMnt(effectivePrice)}
                </span>
                {hasDiscount && (
                  <>
                    <span className="text-base text-[#7A6A58] line-through">
                      {formatMnt(product.price)}
                    </span>
                    <span className="border border-[#B89352] bg-[#F3ECE1] px-2.5 py-0.5 text-xs font-semibold text-[#1C1917]">
                      Хэмнэлт: {formatMnt(savings)}
                    </span>
                  </>
                )}
              </div>

              {product.options.length > 0 && (
                <div className="mt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A6A58]">
                    {product.options[0].name}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {product.options[0].values.map((val) => (
                      <button
                        key={val}
                        type="button"
                        onClick={() => setSelectedOption(val)}
                        className={`border px-4 py-2 text-xs font-medium transition-colors ${
                          selectedOption === val
                            ? "border-[#1C1917] bg-[#1C1917] text-[#E5D2AE]"
                            : "border-[#E6D9CC] bg-white text-[#1C1917] hover:border-[#B89352]"
                        }`}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity & Add */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3">
                  <div className="flex items-center justify-between border border-[#E6D9CC] bg-white w-32 shrink-0">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Хасах"
                      className="px-3.5 py-3.5 text-[#1C1917]"
                    >
                      <Minus className="h-4 w-4" />
                    </button>
                    <span className="text-sm font-bold">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                      aria-label="Нэмэх"
                      className="px-3.5 py-3.5 text-[#1C1917]"
                    >
                      <Plus className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleWishlist(product.id)}
                    className={`flex sm:hidden h-12 flex-1 items-center justify-center gap-2 border text-xs uppercase tracking-[0.16em] ${
                      wishlisted
                        ? "border-[#1C1917] bg-[#1C1917] text-[#E5D2AE]"
                        : "border-[#E6D9CC] bg-white text-[#1C1917]"
                    }`}
                  >
                    <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
                    {wishlisted ? "Хадгалсан" : "Хадгалах"}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToCart(product.id, quantity, selectedOption, true)}
                  className="flex flex-1 items-center justify-center gap-2.5 bg-[#1C1917] px-6 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5D2AE] transition-colors hover:bg-[#B89352] hover:text-[#1C1917]"
                >
                  <ShoppingBag className="h-4 w-4" />
                  Сагсанд нэмэх · {formatMnt(effectivePrice * quantity)}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id)}
                  aria-label="Хүслийн жагсаалт"
                  className={`hidden sm:flex h-13 w-13 items-center justify-center border ${
                    wishlisted
                      ? "border-[#1C1917] bg-[#1C1917] text-[#E5D2AE]"
                      : "border-[#E6D9CC] bg-white text-[#1C1917] hover:border-[#B89352]"
                  }`}
                >
                  <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
                </button>
              </div>

              {/* Delivery & Store Info */}
              <div className="mt-7 grid grid-cols-1 gap-3 border-y border-[#E6D9CC] py-5 sm:grid-cols-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[#B89352]" />
                  <div>
                    <p className="font-semibold text-[#1C1917]">24–48 цагт хүргэлт</p>
                    <p className="text-[#7A6A58]">Хүргэлтийн хөлс: 6,000₮</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B89352]" />
                  <div>
                    <p className="font-semibold text-[#1C1917]">GEM MALL 2F #211</p>
                    <p className="text-[#7A6A58]">Дэлгүүрээс авах: 0₮</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <CreditCard className="mt-0.5 h-4 w-4 shrink-0 text-[#B89352]" />
                  <div>
                    <p className="font-semibold text-[#1C1917]">QPay &amp; eBarimt</p>
                    <p className="text-[#7A6A58]">Хувь хүн / Байгууллага</p>
                  </div>
                </div>
              </div>

              {/* Official Product Description */}
              <div className="mt-6">
                <h2 className="font-serif text-2xl font-medium text-[#1C1917]">
                  Бүтээгдэхүүний дэлгэрэнгүй
                </h2>
                <div className="mt-2 h-px w-10 bg-[#B89352]" />
                <div className="mt-4 text-sm leading-relaxed text-[#1C1917]/85 whitespace-pre-line">
                  {product.description || product.shortDescription}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 border-t border-[#E6D9CC]">
          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B89352]">
            Recommended For You
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#1C1917]">
            Төстэй бүтээгдэхүүнүүд
          </h2>
          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile Bottom Purchase Bar */}
      <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[#B89352]/60 bg-[#FBF9F5]/96 backdrop-blur-md px-4 py-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:hidden shadow-[0_-10px_28px_-14px_rgba(28,25,23,0.28)]">
        <div className="flex items-center gap-3">
          <div className="min-w-0">
            <p className="truncate text-[10px] uppercase tracking-[0.14em] text-[#7A6A58]">
              {product.brandName}
            </p>
            <p className="text-base font-bold text-[#1C1917]">
              {formatMnt(effectivePrice * quantity)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => addToCart(product.id, quantity, selectedOption, true)}
            className="flex flex-1 items-center justify-center gap-2 bg-[#1C1917] py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E5D2AE]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Сагсанд нэмэх
          </button>
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label="Хүслийн жагсаалт"
            className={`flex h-11 w-11 shrink-0 items-center justify-center border ${
              wishlisted
                ? "border-[#1C1917] bg-[#1C1917] text-[#E5D2AE]"
                : "border-[#E6D9CC] bg-white text-[#1C1917]"
            }`}
          >
            <Heart className={`h-4 w-4 ${wishlisted ? "fill-current" : ""}`} />
          </button>
        </div>
      </div>
    </div>
  );
}
