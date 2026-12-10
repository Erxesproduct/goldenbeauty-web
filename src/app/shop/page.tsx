import React from "react";
import type { Metadata } from "next";
import { ShopCatalogClient } from "@/components/ShopCatalogClient";

export const metadata: Metadata = {
  title: "Дэлгүүр · Бүх бүтээгдэхүүн",
  description:
    "Golden Beauty Store — БНСУ-ын албан ёсны 120 гоо сайхны бүтээгдэхүүний бүрэн каталог.",
};

interface ShopPageProps {
  searchParams: Promise<{
    brand?: string;
    category?: string;
    sale?: string;
    sort?: string;
    q?: string;
  }>;
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const params = await searchParams;
  return (
    <div className="bg-[#FBF9F5]">
      <section className="bg-[#1C1917] py-12 sm:py-16 text-[#FBF9F5] border-b border-[#B89352]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E5D2AE]">
            Official K-Beauty Catalog
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium">
            {params.sale === "1" ? "Хямдралтай бүтээгдэхүүнүүд" : "Бүтээгдэхүүний цуглуулга"}
          </h1>
          <p className="mt-2.5 max-w-2xl text-xs sm:text-sm text-[#FBF9F5]/75">
            BOM Cosmetics, 2AN, Dearglam, TOVEGAN, RiRE зэрэг Солонгосын албан ёсны 8 брэндийн 120
            бүтээгдэхүүн.
          </p>
        </div>
      </section>

      <ShopCatalogClient
        initialBrand={params.brand || ""}
        initialCategory={params.category || ""}
        initialSale={params.sale === "1"}
        initialSort={params.sort || "featured"}
        initialQuery={params.q || ""}
      />
    </div>
  );
}
