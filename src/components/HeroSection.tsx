"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import type { ProductRecord } from "@/lib/types";

interface HeroSectionProps {
  featuredProducts: ProductRecord[];
}

export function HeroSection({ featuredProducts }: HeroSectionProps) {
  const lead = featuredProducts[0];
  const rest = featuredProducts.slice(1, 3);

  return (
    <section className="relative overflow-hidden bg-[#1C1917] text-[#FBF9F5]">
      <div className="pointer-events-none absolute inset-0">
        <img
          src="/images/editorial/hero-seoul-gold.jpg"
          alt=""
          className="h-full w-full object-cover opacity-50 sm:opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1917]/90 via-[#1C1917]/75 to-[#1C1917]/95 lg:bg-gradient-to-r lg:from-[#1C1917]/94 lg:via-[#1C1917]/72 lg:to-[#1C1917]/55" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 sm:py-20 lg:px-8 lg:py-26">
        <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Copy */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-5 sm:space-y-6"
          >
            <div className="inline-flex items-center gap-2.5 border border-[#B89352]/45 bg-[#1C1917]/70 px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E5D2AE]">
              <Sparkles className="h-3 w-3 text-[#B89352]" />
              Authorized Korean Beauty Boutique
            </div>

            <h1 className="font-serif text-[38px] sm:text-6xl lg:text-[68px] font-medium leading-[1.01] tracking-[0.01em] text-[#FBF9F5]">
              SEOUL LUXURY,
              <span className="block italic font-normal text-[#E5D2AE] mt-1">
                CURATED IN GOLD.
              </span>
            </h1>

            <p className="max-w-xl text-[13.5px] sm:text-base leading-relaxed text-[#FBF9F5]/85 font-light">
              БНСУ-д үйлдвэрлэгдсэн олон улсын чанарын сертификаттай BOM Cosmetics, 2AN,
              Dearglam, TOVEGAN болон RiRE брэндүүдийн албан ёсны дэлгүүр.
            </p>

            <div className="grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-2 sm:flex sm:flex-row sm:gap-3.5 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center justify-center gap-2.5 bg-[#B89352] px-6 sm:px-8 py-3.5 sm:py-4 text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-[#1C1917] transition-colors hover:bg-[#E5D2AE]"
              >
                Бүтээгдэхүүн үзэх
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/shop?sale=1"
                className="inline-flex items-center justify-center gap-2 border border-[#B89352]/65 px-6 sm:px-8 py-3.5 sm:py-4 text-[11px] sm:text-xs font-medium uppercase tracking-[0.18em] text-[#E5D2AE] transition-colors hover:bg-[#B89352]/15"
              >
                Хямдрал 30% хүртэл
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-3 border-t border-[#B89352]/30 pt-5 max-w-lg">
              <div>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#B89352]">
                  Catalog
                </p>
                <p className="mt-1 font-serif text-base sm:text-lg text-[#FBF9F5]">120+ Бүтээгдэхүүн</p>
              </div>
              <div>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#B89352]">
                  Brands
                </p>
                <p className="mt-1 font-serif text-base sm:text-lg text-[#FBF9F5]">8 K-Beauty Брэнд</p>
              </div>
              <div>
                <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.18em] text-[#B89352]">
                  Boutique
                </p>
                <p className="mt-1 font-serif text-base sm:text-lg text-[#FBF9F5]">GEM MALL 2F</p>
              </div>
            </div>
          </motion.div>

          {/* Right Product Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            {/* Mobile Swipe Showcase */}
            <div className="flex sm:hidden gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 pb-1">
              {featuredProducts.map((product) => (
                <Link
                  key={product.id}
                  href={`/products/${product.slug}`}
                  className="snap-start shrink-0 w-[68vw] max-w-[260px] overflow-hidden border border-[#B89352]/50 bg-white shadow-xl"
                >
                  <div className="relative aspect-square overflow-hidden bg-[#F3ECE1]">
                    {product.images[0] && (
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="h-full w-full object-cover"
                      />
                    )}
                    {product.discountPercent && (
                      <span className="absolute top-2.5 left-2.5 bg-[#B89352] px-2 py-0.5 text-[10px] font-bold text-[#1C1917]">
                        -{product.discountPercent}%
                      </span>
                    )}
                  </div>
                  <div className="bg-[#1C1917] px-3.5 py-3 border-t border-[#B89352]/40">
                    <p className="text-[9px] uppercase tracking-[0.2em] text-[#B89352]">
                      {product.brandName}
                    </p>
                    <p className="mt-0.5 truncate font-serif text-sm text-[#FBF9F5]">
                      {product.name}
                    </p>
                    <div className="mt-0.5 flex items-baseline gap-2">
                      <span className="text-xs font-bold text-[#E5D2AE]">
                        {formatMnt(getEffectivePrice(product))}
                      </span>
                      {product.salePrice && (
                        <span className="text-[10px] text-[#7A6A58] line-through">
                          {formatMnt(product.price)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Desktop Editorial Plinth */}
            <div className="hidden sm:grid grid-cols-12 gap-4 items-end">
              {lead && (
                <Link
                  href={`/products/${lead.slug}`}
                  className="group col-span-7 relative overflow-hidden border border-[#B89352]/55 bg-white shadow-2xl"
                >
                  <div className="relative aspect-[4/4.6] overflow-hidden bg-[#F3ECE1]">
                    {lead.images[0] && (
                      <img
                        src={lead.images[0]}
                        alt={lead.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}
                    {lead.discountPercent && (
                      <span className="absolute top-3.5 left-3.5 bg-[#B89352] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#1C1917]">
                        -{lead.discountPercent}% Off
                      </span>
                    )}
                  </div>
                  <div className="bg-[#1C1917]/95 px-4 py-3.5 border-t border-[#B89352]/40">
                    <p className="text-[9px] uppercase tracking-[0.22em] text-[#B89352]">
                      {lead.brandName} · Featured
                    </p>
                    <p className="mt-0.5 truncate font-serif text-base text-[#FBF9F5]">
                      {lead.name}
                    </p>
                    <div className="mt-1 flex items-baseline gap-2">
                      <span className="text-sm font-bold text-[#E5D2AE]">
                        {formatMnt(getEffectivePrice(lead))}
                      </span>
                      {lead.salePrice && (
                        <span className="text-xs text-[#7A6A58] line-through">
                          {formatMnt(lead.price)}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>
              )}

              <div className="col-span-5 flex flex-col gap-4">
                {rest.map((product) => (
                  <Link
                    key={product.id}
                    href={`/products/${product.slug}`}
                    className="group overflow-hidden border border-[#B89352]/40 bg-white shadow-xl"
                  >
                    <div className="relative aspect-[4/3.6] overflow-hidden bg-[#F3ECE1]">
                      {product.images[0] && (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                    </div>
                    <div className="bg-[#2B2623]/95 px-3.5 py-2.5 border-t border-[#B89352]/30">
                      <p className="truncate font-serif text-sm text-[#FBF9F5]">{product.name}</p>
                      <p className="text-xs font-semibold text-[#E5D2AE]">
                        {formatMnt(getEffectivePrice(product))}
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
