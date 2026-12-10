import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { getBrands, getProductsByBrandSlug } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Албан ёсны 8 брэнд",
  description:
    "BOM Cosmetics, 2AN, Dearglam, TOVEGAN, RiRE, Gentlemask, Louisviel, Reve Lodeur — Golden Beauty Store.",
};

export default function BrandsPage() {
  const brands = getBrands();

  return (
    <div className="bg-[#FBF9F5]">
      <section className="bg-[#1C1917] py-14 sm:py-20 text-[#FBF9F5] border-b border-[#B89352]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E5D2AE]">
            Authorized Korean Brands
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium">
            Албан ёсны 8 брэнд
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#FBF9F5]/75">
            БНСУ-д үйлдвэрлэгдсэн олон улсын чанарын сертификаттай гоо сайхны брэндүүдийн албан
            ёсны цуглуулга.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl divide-y divide-[#E6D9CC] px-4 sm:px-6 lg:px-8">
        {brands.map((brand) => {
          const items = getProductsByBrandSlug(brand.slug);
          return (
            <section key={brand.slug} className="py-14 sm:py-18">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="flex items-center gap-4">
                  {brand.logo && (
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center border border-[#E6D9CC] bg-white p-2">
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                  )}
                  <div>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917]">
                      {brand.name}
                    </h2>
                    <p className="mt-1 max-w-2xl text-xs sm:text-sm text-[#7A6A58]">
                      {brand.description}
                    </p>
                  </div>
                </div>

                <Link
                  href={`/shop?brand=${brand.slug}`}
                  className="inline-flex items-center gap-2 bg-[#1C1917] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5D2AE] hover:bg-[#B89352] hover:text-[#1C1917] self-start sm:self-auto shrink-0"
                >
                  Бүх бүтээгдэхүүн ({items.length}) <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
                {items.slice(0, 4).map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
