"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Percent,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { formatMnt, getEffectivePrice } from "@/lib/catalog";
import { useStore } from "@/lib/store-context";
import type { BannerItem, CategoryNode, ProductRecord } from "@/lib/types";

interface HeroSectionProps {
  featuredProducts: ProductRecord[];
  banners: BannerItem[];
  categories: CategoryNode[];
}

export function HeroSection({
  featuredProducts,
  banners,
  categories,
}: HeroSectionProps) {
  const { addToCart } = useStore();
  const [activeSlide, setActiveSlide] = useState(0);

  const slides = [
    {
      tag: "Seoul Glass-Skin Drop",
      headlineEn: "GLOW LIKE SEOUL.",
      headlineMn: "Гэрэлтсэн тунгалаг арьсны Солонгос нууц.",
      descMn:
        "BOM Glow Layer Mesh Cushion SPF 50+ болон Peptide 24K Gold, Snail Mucin шинэ цуглуулгууд албан ёсны эрхтэйгээр.",
      accentBg: "from-[#FDFBF8] via-[#FAF0E8] to-[#F3E2D5]",
      badgeColor: "bg-[#D97757] text-white",
      product: featuredProducts[0],
      bannerImage: banners[1]?.image || featuredProducts[0]?.images[0],
      ctaHref: "/shop",
      ctaLabel: "Шинэ цуглуулга үзэх",
    },
    {
      tag: "Special Sets · -30% Off",
      headlineEn: "RADIANT SETS.",
      headlineMn: "Арьс арчилгааны иж бүрдэл 30% хүртэл хямдарлаа.",
      descMn:
        "Dearglam Glowy 6-Set, BOM Peptide 24K Gold болон RiRE Collagen Lifting багцууд хамгийн ашигтай үнээр.",
      accentBg: "from-[#FDFBF8] via-[#EEF5F2] to-[#E1EFE9]",
      badgeColor: "bg-[#173B34] text-[#F4E3D7]",
      product: featuredProducts[1] || featuredProducts[0],
      bannerImage: banners[0]?.image || featuredProducts[1]?.images[0],
      ctaHref: "/shop?sale=1",
      ctaLabel: "Хямдралтай багц үзэх",
    },
    {
      tag: "100% Vegan Botanical",
      headlineEn: "PURE K-BEAUTY.",
      headlineMn: "Байгалийн цэвэр веган орц, зөөлөн арчилгаа.",
      descMn:
        "TOVEGAN, 2AN болон GENTLEMASK — эмзэг арьсанд ээлтэй, олон улсын чанарын сертификаттай бүтээгдэхүүнүүд.",
      accentBg: "from-[#FDFBF8] via-[#FBF5E8] to-[#F4E8CC]",
      badgeColor: "bg-[#C89B3C] text-[#162420]",
      product: featuredProducts[2] || featuredProducts[0],
      bannerImage: banners[2]?.image || featuredProducts[2]?.images[0],
      ctaHref: "/brands",
      ctaLabel: "8 брэндтэй танилцах",
    },
  ];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const current = slides[activeSlide];
  const heroProduct = current.product;

  return (
    <section
      className={`relative overflow-hidden bg-gradient-to-br ${current.accentBg} text-[#162420] transition-colors duration-700 border-b border-[#E8DDD4]`}
    >
      {/* Soft Sunlit Organic Halo Shapes (Fresh, Airy Seoul Editorial) */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#C89B3C]/12 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#173B34]/8 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-14 sm:pb-16 lg:px-8 lg:pt-16 lg:pb-18">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Column — Crisp, Luminous & Fresh */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.2em] ${current.badgeColor}`}
              >
                <Sparkles className="h-3 w-3" />
                {current.tag}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full border border-[#173B34]/20 bg-white/80 px-3 py-1 text-[10px] font-semibold text-[#173B34]">
                🇰🇷 Certified K-Beauty
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeSlide}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-3 sm:space-y-4"
              >
                <h1 className="font-serif text-[40px] sm:text-6xl lg:text-[68px] font-semibold leading-[0.98] tracking-tight text-[#173B34]">
                  {current.headlineEn}
                </h1>
                <p className="font-serif text-xl sm:text-2xl italic text-[#D97757]">
                  {current.headlineMn}
                </p>
                <p className="max-w-lg text-[13.5px] sm:text-[15px] leading-relaxed text-[#5F6F6A]">
                  {current.descMn}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Vibrant Pill CTA Row */}
            <div className="grid grid-cols-1 gap-2.5 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3 pt-1">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#173B34] px-7 py-3.5 sm:py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#FDFBF8] shadow-md transition-all hover:bg-[#225148]"
              >
                {current.ctaLabel}
                <ArrowRight className="h-4 w-4 text-[#F4E3D7]" />
              </Link>
              <Link
                href="/shop?sale=1"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D97757] bg-white/85 px-6 py-3.5 sm:py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#D97757] transition-all hover:bg-[#D97757] hover:text-white"
              >
                <Percent className="h-3.5 w-3.5" />
                Хямдрал -30%
              </Link>
            </div>

            {/* Interactive Slide Controls */}
            <div className="flex items-center justify-between pt-2 max-w-md">
              <div className="flex items-center gap-2">
                {slides.map((s, idx) => (
                  <button
                    key={s.tag}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Слайд ${idx + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      idx === activeSlide
                        ? "w-10 bg-[#173B34]"
                        : "w-2.5 bg-[#173B34]/25 hover:bg-[#173B34]/50"
                    }`}
                  />
                ))}
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() =>
                    setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
                  }
                  aria-label="Өмнөх слайд"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#173B34]/20 bg-white/80 text-[#173B34] hover:border-[#173B34]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                  aria-label="Дараагийн слайд"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#173B34]/20 bg-white/80 text-[#173B34] hover:border-[#173B34]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column — Sculpted Korean Boutique Arch Showcase */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Sculpted Arch Frame */}
              <div className="relative overflow-hidden rounded-t-[150px] sm:rounded-t-[220px] rounded-b-3xl border border-[#C89B3C]/40 bg-white p-2.5 sm:p-3.5 shadow-[0_24px_60px_-24px_rgba(23,59,52,0.28)]">
                <div className="relative aspect-[4/4.3] sm:aspect-[4/4.2] overflow-hidden rounded-t-[140px] sm:rounded-t-[208px] rounded-b-2xl bg-[#F4E3D7]/40">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={heroProduct?.images[0] || current.bannerImage}
                      src={heroProduct?.images[0] || current.bannerImage}
                      alt={heroProduct?.name || current.headlineMn}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.55 }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>

                  {/* Top Floating Discount Pill */}
                  {heroProduct?.discountPercent && (
                    <span className="absolute top-5 right-5 sm:top-7 sm:right-7 rounded-full bg-[#D97757] px-3.5 py-1.5 text-xs font-bold text-white shadow-lg">
                      -{heroProduct.discountPercent}% OFF
                    </span>
                  )}
                </div>

                {/* Floating Glass Spotlight Product Bar */}
                {heroProduct && (
                  <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-[#173B34] px-4 py-3.5 text-[#FDFBF8]">
                    <Link
                      href={`/products/${heroProduct.slug}`}
                      className="min-w-0 flex-1 group"
                    >
                      <p className="text-[9.5px] font-semibold uppercase tracking-[0.2em] text-[#F4E3D7]/80">
                        {heroProduct.brandName} · Онцлох
                      </p>
                      <p className="truncate font-serif text-base sm:text-lg text-white group-hover:text-[#F4E3D7]">
                        {heroProduct.name}
                      </p>
                      <div className="mt-0.5 flex items-baseline gap-2">
                        <span className="text-sm font-bold text-[#F4E3D7]">
                          {formatMnt(getEffectivePrice(heroProduct))}
                        </span>
                        {heroProduct.salePrice && (
                          <span className="text-[11px] text-white/55 line-through">
                            {formatMnt(heroProduct.price)}
                          </span>
                        )}
                      </div>
                    </Link>

                    <button
                      type="button"
                      onClick={() =>
                        addToCart(
                          heroProduct.id,
                          1,
                          heroProduct.options[0]?.values[0],
                          true
                        )
                      }
                      aria-label="Сагсанд нэмэх"
                      className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-[#C89B3C] px-4 text-[11px] font-bold uppercase tracking-[0.14em] text-[#162420] transition-colors hover:bg-[#F4E3D7]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Сагсанд</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Fresh K-Beauty Quick Story Bubbles Strip */}
        <div className="mt-9 sm:mt-12 border-t border-[#173B34]/12 pt-6">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar -mx-4 px-4 sm:mx-0 sm:px-0">
            <Link
              href="/shop?sale=1"
              className="group flex shrink-0 items-center gap-2.5 rounded-full border border-[#D97757]/50 bg-[#D97757] px-4 py-2 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              <Percent className="h-3.5 w-3.5" />
              <span>Хямдрал (66)</span>
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                href={`/shop?category=${cat.id}`}
                className="shrink-0 rounded-full border border-[#173B34]/15 bg-white/90 px-4 py-2 text-xs font-medium text-[#173B34] transition-all hover:border-[#173B34] hover:bg-[#173B34] hover:text-[#FDFBF8]"
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
