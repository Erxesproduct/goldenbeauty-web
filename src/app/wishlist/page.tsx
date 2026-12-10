"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { getProductById } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

export default function WishlistPage() {
  const { wishlist, hydrated } = useStore();
  const products = wishlist
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-[#FBF9F5] min-h-[70vh]">
      <section className="bg-[#173B34] py-12 text-[#FDFBF8] border-b border-[#C89B3C]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E5D2AE]">
            Saved Items
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium">
            Хүслийн жагсаалт ({hydrated ? products.length : 0})
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {!hydrated ? (
          <p className="py-16 text-center text-sm text-[#7A6A58]">Ачааллаж байна...</p>
        ) : products.length === 0 ? (
          <div className="mx-auto max-w-md border border-[#E6D9CC] bg-white px-8 py-14 text-center">
            <Heart className="mx-auto h-7 w-7 text-[#B89352]" />
            <h2 className="mt-4 font-serif text-2xl text-[#1C1917]">Хадгалсан бүтээгдэхүүн алга</h2>
            <Link
              href="/shop"
              className="mt-6 inline-block bg-[#1C1917] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5D2AE]"
            >
              Дэлгүүр үзэх
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
