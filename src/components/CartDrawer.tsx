"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    cartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    if (!cartDrawerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCartDrawerOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [cartDrawerOpen, setCartDrawerOpen]);

  if (!cartDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Худалдан авалтын сагс"
      onClick={() => setCartDrawerOpen(false)}
    >
      <div
        className="flex h-[100dvh] w-full max-w-md flex-col bg-[#FBF9F5] shadow-2xl border-l border-[#B89352]/40"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#E6D9CC] px-5 sm:px-6 py-4 sm:py-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B89352]">
              Shopping Bag
            </p>
            <h2 className="mt-0.5 font-serif text-2xl font-medium text-[#1C1917]">
              Таны сагс ({cartCount})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Сагс хаах"
            className="flex h-10 w-10 items-center justify-center border border-[#E6D9CC] text-[#1C1917] hover:border-[#B89352]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5">
          {cart.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-14">
              <div className="flex h-16 w-16 items-center justify-center border border-[#B89352]/60 text-[#B89352]">
                <ShoppingBag className="h-6 w-6" />
              </div>
              <p className="mt-5 font-serif text-2xl text-[#1C1917]">Таны сагс хоосон байна</p>
              <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#7A6A58]">
                БНСУ-ын албан ёсны 120 бүтээгдэхүүнээс өөрт тохирох арьс арчилгаа, нүүр будалтаа
                сонгоорой.
              </p>
              <Link
                href="/shop"
                onClick={() => setCartDrawerOpen(false)}
                className="mt-7 bg-[#1C1917] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5D2AE] hover:bg-[#B89352] hover:text-[#1C1917]"
              >
                Дэлгүүр үзэх
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#E6D9CC]">
              {cart.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const price = getEffectivePrice(product);
                const key = `${item.productId}-${item.selectedOption || "default"}`;

                return (
                  <li key={key} className="flex gap-3.5 py-4 first:pt-0">
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={() => setCartDrawerOpen(false)}
                      className="h-22 w-20 shrink-0 overflow-hidden bg-[#F3ECE1] border border-[#E6D9CC]"
                    >
                      {product.images[0] && (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      )}
                    </Link>

                    <div className="flex flex-1 min-w-0 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-[0.18em] text-[#B89352]">
                            {product.brandName}
                          </p>
                          <Link
                            href={`/products/${product.slug}`}
                            onClick={() => setCartDrawerOpen(false)}
                            className="mt-0.5 block font-serif text-sm font-medium leading-snug text-[#1C1917] hover:text-[#B89352] line-clamp-2"
                          >
                            {product.name}
                          </Link>
                          {item.selectedOption && (
                            <p className="mt-0.5 text-[11px] text-[#7A6A58]">
                              Сонголт: {item.selectedOption}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id, item.selectedOption)}
                          aria-label="Устгах"
                          className="p-1 text-[#7A6A58] hover:text-[#1C1917]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="flex items-center border border-[#E6D9CC] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(product.id, item.quantity - 1, item.selectedOption)
                            }
                            aria-label="Хасах"
                            className="px-2.5 py-1.5 text-[#1C1917]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="w-7 text-center text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(product.id, item.quantity + 1, item.selectedOption)
                            }
                            aria-label="Нэмэх"
                            className="px-2.5 py-1.5 text-[#1C1917]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>
                        <span className="text-sm font-bold text-[#1C1917]">
                          {formatMnt(price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {cart.length > 0 && (
          <div className="border-t border-[#E6D9CC] bg-[#F3ECE1]/70 px-5 sm:px-6 py-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] space-y-4">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#1C1917]/80">
                <span>Бүтээгдэхүүний дүн</span>
                <span>{formatMnt(cartSubtotal)}</span>
              </div>
              <div className="flex justify-between text-xs text-[#7A6A58]">
                <span>Хүргэлт (24–48 цаг)</span>
                <span>6,000₮</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E6D9CC] text-base font-bold text-[#1C1917]">
                <span>Нийт (хүргэлттэй)</span>
                <span className="text-[#B89352]">{formatMnt(cartSubtotal + 6000)}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-2">
              <Link
                href="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className="flex items-center justify-center gap-2 bg-[#1C1917] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5D2AE] transition-colors hover:bg-[#B89352] hover:text-[#1C1917]"
              >
                Захиалга баталгаажуулах
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="border border-[#1C1917]/30 py-2.5 text-center text-[11px] font-medium uppercase tracking-[0.18em] text-[#1C1917] hover:border-[#B89352]"
              >
                Сагс дэлгэрэнгүй үзэх
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
