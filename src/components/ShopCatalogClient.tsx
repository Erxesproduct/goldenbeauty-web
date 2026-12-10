"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import {
  formatMnt,
  getAllProducts,
  getBrands,
  getEffectivePrice,
  getRootCategories,
} from "@/lib/catalog";

interface ShopCatalogClientProps {
  initialBrand?: string;
  initialCategory?: string;
  initialSale?: boolean;
  initialSort?: string;
  initialQuery?: string;
}

type SortKey = "featured" | "bestsellers" | "newest" | "discount" | "price_asc" | "price_desc";

export function ShopCatalogClient({
  initialBrand = "",
  initialCategory = "",
  initialSale = false,
  initialSort = "featured",
  initialQuery = "",
}: ShopCatalogClientProps) {
  const allProducts = useMemo(() => getAllProducts(), []);
  const brands = useMemo(() => getBrands(), []);
  const rootCategories = useMemo(() => getRootCategories(), []);

  const [query, setQuery] = useState(initialQuery);
  const [selectedBrand, setSelectedBrand] = useState<string>(initialBrand || "all");
  const [selectedCategory, setSelectedCategory] = useState<number>(
    Number(initialCategory) || 0
  );
  const [onlySale, setOnlySale] = useState<boolean>(initialSale);
  const [maxPrice, setMaxPrice] = useState<number>(600000);
  const [sortBy, setSortBy] = useState<SortKey>(
    (["featured", "bestsellers", "newest", "discount", "price_asc", "price_desc"].includes(
      initialSort
    )
      ? initialSort
      : "featured") as SortKey
  );
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    if (!filtersOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [filtersOpen]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = allProducts.filter((p) => {
      if (selectedBrand !== "all" && p.brandSlug !== selectedBrand) return false;
      if (
        selectedCategory > 0 &&
        p.categoryId !== selectedCategory &&
        !p.categoryIds.includes(selectedCategory) &&
        p.rootCategoryId !== selectedCategory &&
        !p.rootCategoryIds.includes(selectedCategory)
      ) {
        return false;
      }
      if (onlySale && !p.isOnSale) return false;
      if (getEffectivePrice(p) > maxPrice) return false;
      if (q) {
        const hay = `${p.name} ${p.brandName} ${p.categoryName} ${p.shortDescription} ${p.description}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list = [...list];
    switch (sortBy) {
      case "bestsellers":
        list.sort((a, b) => (a.bestsellerRank ?? 999) - (b.bestsellerRank ?? 999));
        break;
      case "newest":
        list.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
        break;
      case "discount":
        list.sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0));
        break;
      case "price_asc":
        list.sort((a, b) => getEffectivePrice(a) - getEffectivePrice(b));
        break;
      case "price_desc":
        list.sort((a, b) => getEffectivePrice(b) - getEffectivePrice(a));
        break;
      default:
        break;
    }

    return list;
  }, [allProducts, maxPrice, onlySale, query, selectedBrand, selectedCategory, sortBy]);

  const activeFilterCount =
    (selectedBrand !== "all" ? 1 : 0) +
    (selectedCategory > 0 ? 1 : 0) +
    (onlySale ? 1 : 0) +
    (maxPrice < 600000 ? 1 : 0) +
    (query.trim().length > 0 ? 1 : 0);

  const resetFilters = () => {
    setQuery("");
    setSelectedBrand("all");
    setSelectedCategory(0);
    setOnlySale(false);
    setMaxPrice(600000);
    setSortBy("featured");
  };

  const renderFilterSections = () => (
    <div className="space-y-6">
      <label className="flex items-center justify-between border border-[#B89352]/60 bg-[#F3ECE1]/60 px-4 py-3 cursor-pointer">
        <span className="text-xs font-semibold text-[#1C1917]">Зөвхөн хямдралтай бүтээгдэхүүн</span>
        <input
          type="checkbox"
          checked={onlySale}
          onChange={(e) => setOnlySale(e.target.checked)}
          className="h-4 w-4 accent-[#1C1917]"
        />
      </label>

      <div className="border-b border-[#E6D9CC] pb-5">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B89352]">
          Ангилал
        </h3>
        <div className="mt-3 space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedCategory(0)}
            className={`flex w-full items-center justify-between py-1 text-left text-xs ${
              selectedCategory === 0 ? "font-bold text-[#1C1917]" : "text-[#7A6A58] hover:text-[#1C1917]"
            }`}
          >
            <span>Бүх ангилал</span>
            <span>{allProducts.length}</span>
          </button>
          {rootCategories.map((cat) => (
            <div key={cat.id}>
              <button
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex w-full items-center justify-between py-1 text-left text-xs ${
                  selectedCategory === cat.id
                    ? "font-bold text-[#B89352]"
                    : "text-[#1C1917]/80 hover:text-[#B89352]"
                }`}
              >
                <span>{cat.name}</span>
              </button>
              {selectedCategory === cat.id && cat.children.length > 0 && (
                <div className="ml-3 mt-1 space-y-1 border-l border-[#E6D9CC] pl-3">
                  {cat.children.map((sub) => (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => setSelectedCategory(sub.id)}
                      className="block py-0.5 text-left text-[11px] text-[#7A6A58] hover:text-[#1C1917]"
                    >
                      {sub.name}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="border-b border-[#E6D9CC] pb-5">
        <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B89352]">
          Брэндүүд
        </h3>
        <div className="mt-3 space-y-1.5">
          <button
            type="button"
            onClick={() => setSelectedBrand("all")}
            className={`flex w-full items-center justify-between py-1 text-left text-xs ${
              selectedBrand === "all" ? "font-bold text-[#1C1917]" : "text-[#7A6A58]"
            }`}
          >
            <span>Бүх брэнд</span>
            <span>{allProducts.length}</span>
          </button>
          {brands.map((brand) => (
            <button
              key={brand.slug}
              type="button"
              onClick={() => setSelectedBrand(brand.slug)}
              className={`flex w-full items-center justify-between py-1 text-left text-xs ${
                selectedBrand === brand.slug
                  ? "font-bold text-[#B89352]"
                  : "text-[#1C1917]/80 hover:text-[#B89352]"
              }`}
            >
              <span>{brand.name}</span>
              <span className="text-[#7A6A58]">{brand.productCount}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="border-b border-[#E6D9CC] pb-5">
        <div className="flex items-center justify-between">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#B89352]">
            Үнийн хязгаар
          </h3>
          <span className="text-xs font-bold text-[#1C1917]">{formatMnt(maxPrice)}</span>
        </div>
        <input
          type="range"
          min={20000}
          max={600000}
          step={10000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          aria-label="Үнийн дээд хязгаар"
          className="mt-3 w-full accent-[#1C1917]"
        />
        <div className="mt-1 flex justify-between text-[10px] text-[#7A6A58]">
          <span>20,000₮</span>
          <span>600,000₮</span>
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={resetFilters}
          className="flex w-full items-center justify-center gap-2 border border-[#1C1917] py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#E5D2AE]"
        >
          <X className="h-3.5 w-3.5" />
          Шүүлтүүр цэвэрлэх
        </button>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-3.5 border-b border-[#E6D9CC] pb-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A6A58]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Бүтээгдэхүүн, брэнд хайх..."
            className="w-full border border-[#E6D9CC] bg-white py-2.5 sm:py-3 pl-10 pr-4 text-base sm:text-sm text-[#1C1917] placeholder:text-[#7A6A58] focus:border-[#B89352] focus:outline-none"
          />
        </div>

        <div className="flex items-center justify-between gap-2.5 sm:justify-end sm:gap-3">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="inline-flex items-center gap-2 border border-[#E6D9CC] bg-white px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1C1917] lg:hidden shrink-0"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#B89352]" />
            <span>Шүүлтүүр{activeFilterCount > 0 ? ` (${activeFilterCount})` : ""}</span>
          </button>

          <select
            aria-label="Эрэмбэлэх"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="border border-[#E6D9CC] bg-white px-3 py-2.5 text-xs text-[#1C1917] focus:border-[#B89352] focus:outline-none"
          >
            <option value="featured">Онцлох дараалал</option>
            <option value="bestsellers">Хамгийн эрэлттэй</option>
            <option value="discount">Хямдралын хувиар</option>
            <option value="newest">Шинэ бүтээгдэхүүн</option>
            <option value="price_asc">Үнэ: Багаас их</option>
            <option value="price_desc">Үнэ: Ихээс бага</option>
          </select>

          <span className="hidden sm:inline text-xs text-[#7A6A58]">
            Нийт <strong className="text-[#1C1917]">{filteredProducts.length}</strong> бүтээгдэхүүн
          </span>
        </div>
      </div>

      {/* Mobile Quick-Tap Category & Sale Pills */}
      <div className="mt-4 space-y-2 lg:hidden">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar -mx-4 px-4">
          <button
            type="button"
            onClick={() => setOnlySale((v) => !v)}
            className={`shrink-0 border px-3 py-1.5 text-[11px] font-semibold transition-colors ${
              onlySale
                ? "border-[#B89352] bg-[#B89352] text-[#1C1917]"
                : "border-[#B89352]/60 bg-[#F3ECE1] text-[#1C1917]"
            }`}
          >
            Хямдралтай %
          </button>
          <button
            type="button"
            onClick={() => setSelectedCategory(0)}
            className={`shrink-0 border px-3 py-1.5 text-[11px] ${
              selectedCategory === 0
                ? "border-[#1C1917] bg-[#1C1917] text-[#E5D2AE]"
                : "border-[#E6D9CC] bg-white text-[#1C1917]"
            }`}
          >
            Бүгд ({filteredProducts.length})
          </button>
          {rootCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={`shrink-0 border px-3 py-1.5 text-[11px] ${
                selectedCategory === cat.id
                  ? "border-[#1C1917] bg-[#1C1917] text-[#E5D2AE]"
                  : "border-[#E6D9CC] bg-white text-[#1C1917]"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 sm:mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
        <aside className="hidden lg:block lg:col-span-3">{renderFilterSections()}</aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="border border-[#E6D9CC] bg-white px-6 py-16 text-center">
              <p className="font-serif text-2xl text-[#1C1917]">Тохирох бүтээгдэхүүн олдсонгүй</p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-6 bg-[#1C1917] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#E5D2AE]"
              >
                Шүүлтүүр цэвэрлэх
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Slide-Over Filter Sheet */}
      {filtersOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/70 backdrop-blur-xs lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Шүүлтүүр"
          onClick={() => setFiltersOpen(false)}
        >
          <div
            className="flex h-[100dvh] w-[88%] max-w-sm flex-col bg-[#FBF9F5] border-l border-[#B89352]/50 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E6D9CC] px-5 py-4">
              <h2 className="font-serif text-2xl text-[#1C1917]">Шүүлтүүр</h2>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                aria-label="Хаах"
                className="flex h-10 w-10 items-center justify-center border border-[#E6D9CC]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-5">{renderFilterSections()}</div>
            <div className="border-t border-[#E6D9CC] bg-[#F3ECE1]/60 px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="w-full bg-[#1C1917] py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5D2AE]"
              >
                Үр дүн харах ({filteredProducts.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
