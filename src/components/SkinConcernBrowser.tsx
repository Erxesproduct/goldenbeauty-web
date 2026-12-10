"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { getProductsInCategory, getSkinConcernSubcategories } from "@/lib/catalog";

export function SkinConcernBrowser() {
  const concerns = useMemo(() => getSkinConcernSubcategories(), []);
  const [activeId, setActiveId] = useState<number>(concerns[0]?.id ?? 354657);

  const products = useMemo(() => {
    const direct = getProductsInCategory(activeId);
    return (direct.length > 0 ? direct : getProductsInCategory(354657)).slice(0, 4);
  }, [activeId]);

  if (concerns.length === 0) return null;

  return (
    <section className="bg-[#F4E3D7]/35 py-14 sm:py-24 border-y border-[#E8DDD4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B89352]">
              Targeted K-Beauty Care
            </p>
            <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium text-[#1C1917]">
              Арьсны асуудлаар сонгох
            </h2>
          </div>
          <Link
            href="/shop?category=354657"
            className="inline-flex items-center gap-2 border-b border-[#B89352] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] hover:text-[#B89352] self-start sm:self-auto"
          >
            Бүгдийг харах <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* Horizontal Swipeable Concern Tabs on Mobile */}
        <div className="mt-6 sm:mt-8 flex gap-2 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">
          {concerns.map((concern) => {
            const active = concern.id === activeId;
            return (
              <button
                key={concern.id}
                type="button"
                onClick={() => setActiveId(concern.id)}
                className={`shrink-0 rounded-full border px-4 py-2.5 text-xs font-medium transition-all ${
                  active
                    ? "border-[#173B34] bg-[#173B34] text-[#FDFBF8]"
                    : "border-[#E8DDD4] bg-white text-[#173B34] hover:border-[#173B34]"
                }`}
              >
                {concern.name}
              </button>
            );
          })}
        </div>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
