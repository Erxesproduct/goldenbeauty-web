"use client";

import React from "react";
import Link from "next/link";
import { Eye, Heart, ShoppingBag } from "lucide-react";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { ProductRecord } from "@/lib/types";

interface ProductCardProps {
  product: ProductRecord;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const wishlisted = isWishlisted(product.id);
  const effectivePrice = getEffectivePrice(product);
  const hasDiscount = product.salePrice !== null && product.salePrice < product.price;
  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || null;

  return (
    <article className="group relative flex h-full flex-col bg-white border border-[#E6D9CC] transition-all duration-500 hover:border-[#B89352] hover:shadow-[0_18px_40px_-24px_rgba(28,25,23,0.22)]">
      {/* Image Frame */}
      <div className="relative aspect-[4/4.2] overflow-hidden bg-[#F3ECE1]/60">
        <Link href={`/products/${product.slug}`} className="block h-full w-full">
          {primaryImage ? (
            <>
              <img
                src={primaryImage}
                alt={product.name}
                loading="lazy"
                className={`h-full w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
                  secondaryImage ? "sm:group-hover:opacity-0" : ""
                }`}
              />
              {secondaryImage && (
                <img
                  src={secondaryImage}
                  alt={`${product.name} — нэмэлт зураг`}
                  loading="lazy"
                  className="hidden sm:block absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 ease-out group-hover:opacity-100 group-hover:scale-[1.04]"
                />
              )}
            </>
          ) : (
            <div className="flex h-full w-full items-center justify-center text-xs uppercase tracking-[0.2em] text-[#7A6A58]">
              {product.brandName}
            </div>
          )}
        </Link>

        {/* Badges */}
        <div className="pointer-events-none absolute top-2 left-2 sm:top-3 sm:left-3 flex flex-col gap-1">
          {hasDiscount && product.discountPercent && (
            <span className="bg-[#B89352] px-2 py-0.5 sm:px-2.5 sm:py-1 text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.14em] text-[#1C1917]">
              -{product.discountPercent}%
            </span>
          )}
          {product.isBestseller && (
            <span className="bg-[#1C1917]/90 px-2 py-0.5 sm:px-2.5 sm:py-1 text-[8.5px] sm:text-[10px] font-medium uppercase tracking-[0.16em] text-[#E5D2AE]">
              Best
            </span>
          )}
          {product.isSet && !hasDiscount && (
            <span className="bg-[#F3ECE1]/95 px-2 py-0.5 text-[8.5px] sm:text-[10px] font-semibold uppercase tracking-[0.14em] text-[#1C1917]">
              Set
            </span>
          )}
        </div>

        {/* Top-Right Icons */}
        <div className="absolute top-2 right-2 sm:top-3 sm:right-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={wishlisted ? "Хүслийн жагсаалтаас хасах" : "Хүслийн жагсаалтад нэмэх"}
            className={`flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center border transition-colors ${
              wishlisted
                ? "border-[#1C1917] bg-[#1C1917] text-[#E5D2AE]"
                : "border-[#E6D9CC] bg-white/92 text-[#1C1917] hover:border-[#B89352]"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${wishlisted ? "fill-current" : ""}`} />
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label="Шуурхай харах"
            className="hidden sm:flex h-9 w-9 items-center justify-center border border-[#E6D9CC] bg-white/92 text-[#1C1917] transition-colors hover:border-[#B89352]"
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>

        {/* Desktop Quick Add */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 opacity-0 transition-all duration-300 group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 hidden sm:block">
          <button
            type="button"
            onClick={() => addToCart(product.id, 1, product.options[0]?.values[0], true)}
            className="flex w-full items-center justify-center gap-2 bg-[#1C1917]/95 py-3 text-[11px] font-medium uppercase tracking-[0.2em] text-[#E5D2AE] transition-colors hover:bg-[#B89352] hover:text-[#1C1917]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Сагсанд нэмэх
          </button>
        </div>
      </div>

      {/* Product Info */}
      <div className="flex flex-1 flex-col justify-between p-3 sm:p-4">
        <div>
          <div className="mb-1 flex items-center justify-between gap-1 text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B89352]">
            <span className="truncate">{product.brandName}</span>
            {product.size && <span className="shrink-0 text-[#7A6A58]">{product.size}</span>}
          </div>

          <Link href={`/products/${product.slug}`} className="group/title block">
            <h3 className="font-serif text-[14.5px] sm:text-[17px] font-medium leading-snug text-[#1C1917] transition-colors group-hover/title:text-[#B89352] line-clamp-2">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-3 pt-2.5 border-t border-[#E6D9CC]/70">
          <div className="flex flex-wrap items-baseline gap-1.5 sm:gap-2">
            <span className="text-[13.5px] sm:text-base font-bold tracking-tight text-[#1C1917]">
              {formatMnt(effectivePrice)}
            </span>
            {hasDiscount && (
              <span className="text-[10.5px] sm:text-xs text-[#7A6A58] line-through">
                {formatMnt(product.price)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={() => addToCart(product.id, 1, product.options[0]?.values[0], true)}
            className="mt-2.5 flex w-full items-center justify-center gap-1.5 bg-[#1C1917] py-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#E5D2AE] active:bg-[#B89352] active:text-[#1C1917] sm:hidden"
          >
            <ShoppingBag className="h-3 w-3 shrink-0" />
            <span>Сагсанд</span>
          </button>
        </div>
      </div>
    </article>
  );
}
