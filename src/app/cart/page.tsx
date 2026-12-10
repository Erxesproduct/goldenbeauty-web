"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    hydrated,
    updateCartQuantity,
    removeFromCart,
    clearCart,
  } = useStore();

  return (
    <div className="bg-[#FBF9F5] min-h-[70vh]">
      <section className="bg-[#173B34] py-12 text-[#FDFBF8] border-b border-[#C89B3C]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E5D2AE]">
            Shopping Bag
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium">
            Худалдан авалтын сагс ({hydrated ? cartCount : 0})
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!hydrated ? (
          <p className="py-16 text-center text-sm text-[#7A6A58]">Ачааллаж байна...</p>
        ) : cart.length === 0 ? (
          <div className="mx-auto max-w-md border border-[#E6D9CC] bg-white px-8 py-14 text-center">
            <ShoppingBag className="mx-auto h-7 w-7 text-[#B89352]" />
            <h2 className="mt-4 font-serif text-2xl text-[#1C1917]">Таны сагс хоосон байна</h2>
            <Link
              href="/shop"
              className="mt-6 inline-block bg-[#1C1917] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5D2AE]"
            >
              Дэлгүүр үзэх
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 border border-[#E6D9CC] bg-white">
              <div className="flex items-center justify-between border-b border-[#E6D9CC] px-5 py-4">
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917]">
                  Сонгосон бүтээгдэхүүнүүд
                </span>
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs text-[#7A6A58] hover:text-[#1C1917]"
                >
                  Сагс хоослох
                </button>
              </div>
              <ul className="divide-y divide-[#E6D9CC]">
                {cart.map((item) => {
                  const product = getProductById(item.productId);
                  if (!product) return null;
                  const price = getEffectivePrice(product);
                  const key = `${item.productId}-${item.selectedOption || "default"}`;
                  return (
                    <li
                      key={key}
                      className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center"
                    >
                      <Link
                        href={`/products/${product.slug}`}
                        className="h-24 w-22 shrink-0 overflow-hidden bg-[#F3ECE1] border border-[#E6D9CC]"
                      >
                        {product.images[0] && (
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </Link>
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] uppercase tracking-[0.18em] text-[#B89352]">
                          {product.brandName}
                        </p>
                        <Link
                          href={`/products/${product.slug}`}
                          className="mt-0.5 block font-serif text-lg font-medium text-[#1C1917] hover:text-[#B89352]"
                        >
                          {product.name}
                        </Link>
                        {item.selectedOption && (
                          <p className="text-xs text-[#7A6A58]">Сонголт: {item.selectedOption}</p>
                        )}
                      </div>
                      <div className="flex items-center justify-between gap-4 sm:justify-end">
                        <div className="flex items-center border border-[#E6D9CC]">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(product.id, item.quantity - 1, item.selectedOption)
                            }
                            aria-label="Хасах"
                            className="px-3 py-2"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-9 text-center text-xs font-bold">{item.quantity}</span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(product.id, item.quantity + 1, item.selectedOption)
                            }
                            aria-label="Нэмэх"
                            className="px-3 py-2"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <span className="w-24 text-right font-bold text-[#1C1917]">
                          {formatMnt(price * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id, item.selectedOption)}
                          aria-label="Устгах"
                          className="p-2 text-[#7A6A58] hover:text-[#1C1917]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <div className="sticky top-28 border border-[#B89352]/60 bg-white p-6 space-y-5">
                <h2 className="font-serif text-2xl text-[#1C1917]">Захиалгын хураангуй</h2>
                <div className="space-y-2 border-y border-[#E6D9CC] py-4 text-sm">
                  <div className="flex justify-between">
                    <span>Бүтээгдэхүүний дүн</span>
                    <span>{formatMnt(cartSubtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#7A6A58]">
                    <span>Хүргэлт (24–48 цаг)</span>
                    <span>6,000₮</span>
                  </div>
                  <div className="flex justify-between pt-2 text-base font-bold text-[#1C1917]">
                    <span>Нийт дүн</span>
                    <span className="text-[#B89352]">{formatMnt(cartSubtotal + 6000)}</span>
                  </div>
                </div>
                <Link
                  href="/checkout"
                  className="flex w-full items-center justify-center gap-2 bg-[#1C1917] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5D2AE] hover:bg-[#B89352] hover:text-[#1C1917]"
                >
                  Захиалга баталгаажуулах <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
