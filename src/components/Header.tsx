"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X,
} from "lucide-react";
import {
  formatMnt,
  getAllProducts,
  getBrands,
  getEffectivePrice,
  getProductsInCategory,
  getRootCategories,
} from "@/lib/catalog";
import { useStore } from "@/lib/store-context";

const NAV_LINKS = [
  { href: "/", label: "НҮҮР", mega: null },
  { href: "/shop", label: "ДЭЛГҮҮР", mega: "shop" as const },
  { href: "/shop?sale=1", label: "ХЯМДРАЛ", mega: null },
  { href: "/brands", label: "БРЭНДҮҮД", mega: "brands" as const },
  { href: "/journal", label: "МЭДЭЭ & ЗӨВЛӨГӨӨ", mega: null },
  { href: "/about", label: "GEM MALL & ХОЛБОО", mega: null },
];

export function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, setCartDrawerOpen, hydrated } = useStore();
  const [activeMega, setActiveMega] = useState<"shop" | "brands" | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  const [searchQuery, setSearchQuery] = useState("");
  const [scrolled, setScrolled] = useState(false);

  if (menuPath !== pathname) {
    setMenuPath(pathname);
    if (activeMega !== null) setActiveMega(null);
    if (mobileOpen) setMobileOpen(false);
    if (searchOpen) setSearchOpen(false);
  }

  const rootCategories = useMemo(() => getRootCategories(), []);
  const brands = useMemo(() => getBrands(), []);
  const allProducts = useMemo(() => getAllProducts(), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMega(null);
        setSearchOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return allProducts.slice(0, 6);
    return allProducts
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brandName.toLowerCase().includes(q) ||
          p.categoryName.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [allProducts, searchQuery]);

  return (
    <>
      {/* Botanical Emerald Top Bar */}
      <div className="bg-[#173B34] text-[#FDFBF8] border-b border-[#C89B3C]/30">
        <div className="mx-auto flex max-w-7xl items-center justify-center md:justify-between px-4 py-2 text-[10px] sm:text-[11px] tracking-[0.14em] sm:px-6 lg:px-8">
          <span className="truncate text-[#F4E3D7] text-center md:text-left">
            🇰🇷 БНСУ-ын албан ёсны гоо сайхан · GEM MALL 2F #211
          </span>
          <div className="hidden md:flex items-center gap-5 text-[#FDFBF8]/85 shrink-0">
            <Link href="/delivery" className="hover:text-[#F4E3D7] transition-colors">
              Хүргэлт 6,000₮ (24–48 цаг)
            </Link>
            <span className="text-[#C89B3C]/50">|</span>
            <Link href="/orders" className="hover:text-[#F4E3D7] transition-colors">
              Захиалга шалгах
            </Link>
            <span className="text-[#C89B3C]/50">|</span>
            <a href="tel:80114014" className="text-[#F4E3D7] font-semibold hover:underline">
              8011-4014
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        onMouseLeave={() => setActiveMega(null)}
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? "bg-[#FDFBF8]/96 backdrop-blur-md border-b border-[#E8DDD4] shadow-[0_8px_28px_-18px_rgba(23,59,52,0.18)]"
            : "bg-[#FDFBF8] border-b border-[#E8DDD4]/80"
        }`}
      >
        <div className="mx-auto grid h-16 sm:h-20 max-w-7xl grid-cols-[1fr_auto_1fr] lg:flex items-center justify-between px-3 sm:px-6 lg:px-8">
          {/* Mobile Left Controls */}
          <div className="flex items-center gap-0.5 lg:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Цэс нээх"
              className="flex h-10 w-10 items-center justify-center text-[#1C1917] hover:text-[#B89352]"
            >
              <Menu className="h-5 w-5" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Хайлт"
              className="flex h-10 w-10 items-center justify-center text-[#1C1917] hover:text-[#B89352]"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.7} />
            </button>
          </div>

          {/* Golden Beauty Wordmark */}
          <Link
            href="/"
            className="flex flex-col items-center lg:items-start group justify-self-center"
            aria-label="Golden Beauty Store Нүүр"
          >
            <span className="font-serif text-[19px] sm:text-[24px] font-semibold tracking-[0.16em] sm:tracking-[0.2em] text-[#173B34] transition-colors group-hover:text-[#D97757] whitespace-nowrap">
              GOLDEN <span className="text-[#C89B3C] font-normal italic">BEAUTY</span>
            </span>
            <span className="text-[7.5px] sm:text-[8.5px] uppercase tracking-[0.28em] text-[#7A6A58] -mt-0.5">
              Authorized K-Beauty Boutique
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7" aria-label="Үндсэн цэс">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : !item.href.includes("?") && pathname.startsWith(item.href);

              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setActiveMega(item.mega)}
                >
                  <Link
                    href={item.href}
                    className={`flex items-center gap-1 py-2 text-[11px] font-medium uppercase tracking-[0.18em] transition-colors ${
                      isActive ? "text-[#B89352]" : "text-[#1C1917]/85 hover:text-[#B89352]"
                    }`}
                  >
                    <span>{item.label}</span>
                    {item.mega && (
                      <ChevronDown
                        className={`h-3 w-3 text-[#B89352] transition-transform duration-200 ${
                          activeMega === item.mega ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </Link>
                  {isActive && (
                    <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B89352]" />
                  )}
                </div>
              );
            })}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center justify-end gap-0.5 sm:gap-2">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Хайлт"
              className="hidden lg:flex h-10 w-10 items-center justify-center text-[#1C1917] transition-colors hover:text-[#B89352]"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </button>

            <Link
              href="/account"
              aria-label="Миний бүртгэл"
              className="hidden lg:flex h-10 w-10 items-center justify-center text-[#1C1917] transition-colors hover:text-[#B89352]"
            >
              <User className="h-[18px] w-[18px]" strokeWidth={1.6} />
            </Link>

            <Link
              href="/wishlist"
              aria-label="Хүслийн жагсаалт"
              className="relative flex h-10 w-10 items-center justify-center text-[#1C1917] transition-colors hover:text-[#B89352]"
            >
              <Heart className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {hydrated && wishlist.length > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center bg-[#E5D2AE] px-1 text-[9px] font-bold text-[#1C1917]">
                  {wishlist.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={() => setCartDrawerOpen(true)}
              aria-label="Сагс"
              className="relative flex h-10 w-10 items-center justify-center text-[#1C1917] transition-colors hover:text-[#B89352]"
            >
              <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.6} />
              {hydrated && cartCount > 0 && (
                <span className="absolute top-1.5 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#173B34] px-1 text-[9px] font-semibold text-[#F4E3D7]">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop Mega-Menu: SHOP (9 Real Categories) */}
        {activeMega === "shop" && (
          <div className="hidden lg:block border-t border-[#B89352]/40 bg-[#FBF9F5] shadow-2xl">
            <div className="mx-auto grid max-w-7xl grid-cols-12 gap-8 px-8 py-9">
              <div className="col-span-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B89352]">
                  Ангиллаар сонгох · 9 Үндсэн Ангилал
                </p>
                <div className="mt-5 grid grid-cols-3 gap-x-6 gap-y-4">
                  {rootCategories.map((cat) => {
                    const count = getProductsInCategory(cat.id).length;
                    return (
                      <Link
                        key={cat.id}
                        href={`/shop?category=${cat.id}`}
                        onClick={() => setActiveMega(null)}
                        className="group flex items-baseline justify-between border-b border-[#E6D9CC] pb-2.5 transition-colors hover:border-[#B89352]"
                      >
                        <span className="text-sm font-medium text-[#1C1917] group-hover:text-[#B89352]">
                          {cat.name}
                        </span>
                        <span className="text-[11px] text-[#7A6A58]">{count}</span>
                      </Link>
                    );
                  })}
                </div>
                <div className="mt-6 flex items-center gap-6 text-[11px] uppercase tracking-[0.18em]">
                  <Link
                    href="/shop"
                    onClick={() => setActiveMega(null)}
                    className="font-semibold text-[#1C1917] hover:text-[#B89352]"
                  >
                    Бүх бүтээгдэхүүн ({allProducts.length}) →
                  </Link>
                  <Link
                    href="/shop?sale=1"
                    onClick={() => setActiveMega(null)}
                    className="font-semibold text-[#B89352] hover:text-[#1C1917]"
                  >
                    Хямдралтай (10%–30%)
                  </Link>
                  <Link
                    href="/shop?category=354699"
                    onClick={() => setActiveMega(null)}
                    className="text-[#7A6A58] hover:text-[#1C1917]"
                  >
                    Арьс арчилгааны ком
                  </Link>
                </div>
              </div>

              <div className="col-span-4 border-l border-[#E6D9CC] pl-8">
                <div className="rounded-2xl bg-[#173B34] p-6 text-[#FDFBF8]">
                  <p className="text-[10px] uppercase tracking-[0.26em] text-[#F4E3D7]">
                    Seoul Flagship Sets
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium">
                    24K Gold &amp; Glowy Sets
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#FBF9F5]/75">
                    BOM Peptide 24K Gold, Dearglam 6 Glowy Set болон TOVEGAN 100% веган багцууд
                    30% хүртэлх онцгой хямдралтай.
                  </p>
                  <Link
                    href="/shop?category=354699"
                    onClick={() => setActiveMega(null)}
                    className="mt-5 inline-block border border-[#B89352] px-5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E5D2AE] transition-colors hover:bg-[#B89352] hover:text-[#1C1917]"
                  >
                    Ком багцууд үзэх
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Desktop Mega-Menu: BRANDS (8 Authorized K-Beauty Houses) */}
        {activeMega === "brands" && (
          <div className="hidden lg:block border-t border-[#B89352]/40 bg-[#FBF9F5] shadow-2xl">
            <div className="mx-auto max-w-7xl px-8 py-9">
              <div className="flex items-center justify-between">
                <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#B89352]">
                  БНСУ-ын Албан Ёсны 8 Брэнд
                </p>
                <Link
                  href="/brands"
                  onClick={() => setActiveMega(null)}
                  className="text-[11px] uppercase tracking-[0.2em] text-[#1C1917] hover:text-[#B89352]"
                >
                  Бүх брэнд үзэх →
                </Link>
              </div>

              <div className="mt-6 grid grid-cols-4 gap-4">
                {brands.map((brand) => (
                  <Link
                    key={brand.slug}
                    href={`/shop?brand=${brand.slug}`}
                    onClick={() => setActiveMega(null)}
                    className="group flex items-center gap-3.5 border border-[#E6D9CC] bg-[#F3ECE1]/50 p-4 transition-all hover:border-[#B89352]"
                  >
                    {brand.logo && (
                      <div className="h-11 w-11 shrink-0 overflow-hidden bg-white border border-[#E6D9CC] p-1 flex items-center justify-center">
                        <img
                          src={brand.logo}
                          alt={brand.name}
                          className="max-h-full max-w-full object-contain"
                        />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate font-serif text-base font-semibold text-[#1C1917] group-hover:text-[#B89352]">
                        {brand.name}
                      </p>
                      <p className="text-[10px] uppercase tracking-[0.16em] text-[#7A6A58]">
                        {brand.productCount} бүтээгдэхүүн
                      </p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Instant Search Drawer */}
        {searchOpen && (
          <div className="border-t border-[#B89352]/40 bg-[#FBF9F5] shadow-xl max-h-[75dvh] overflow-y-auto">
            <div className="mx-auto max-w-4xl px-4 py-5 sm:px-6 sm:py-6">
              <div className="flex items-center gap-3 border-b border-[#1C1917]/30 pb-3">
                <Search className="h-4 w-4 shrink-0 text-[#7A6A58]" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Бүтээгдэхүүн, брэнд хайх (BOM, Snail, Cushion, 2AN, TOVEGAN)..."
                  autoFocus
                  className="w-full bg-transparent text-base sm:text-sm text-[#1C1917] placeholder:text-[#7A6A58] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  aria-label="Хайлт хаах"
                  className="p-1.5 text-[#7A6A58] hover:text-[#1C1917]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#7A6A58]">
                  {searchQuery.trim()
                    ? `Хайлтын илэрц (${searchResults.length})`
                    : "Эрэлттэй бүтээгдэхүүнүүд"}
                </p>
                {searchResults.length === 0 ? (
                  <p className="mt-4 text-sm text-[#7A6A58]">
                    &ldquo;{searchQuery}&rdquo; хайлтаар илэрц олдсонгүй.
                  </p>
                ) : (
                  <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {searchResults.map((p) => (
                      <Link
                        key={p.id}
                        href={`/products/${p.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 border border-[#E6D9CC] bg-[#F3ECE1]/45 p-2.5 transition-colors hover:border-[#B89352]"
                      >
                        <div className="h-14 w-14 shrink-0 overflow-hidden bg-white">
                          {p.images[0] && (
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[10px] uppercase tracking-[0.16em] text-[#7A6A58]">
                            {p.brandName}
                          </p>
                          <p className="truncate font-serif text-sm font-medium text-[#1C1917]">
                            {p.name}
                          </p>
                          <div className="flex items-baseline gap-2">
                            <span className="text-xs font-semibold text-[#B89352]">
                              {formatMnt(getEffectivePrice(p))}
                            </span>
                            {p.salePrice && (
                              <span className="text-[10px] text-[#7A6A58] line-through">
                                {formatMnt(p.price)}
                              </span>
                            )}
                          </div>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}

                {searchQuery.trim() && (
                  <div className="mt-4 text-right">
                    <Link
                      href={`/shop?q=${encodeURIComponent(searchQuery.trim())}`}
                      onClick={() => setSearchOpen(false)}
                      className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B89352] hover:text-[#1C1917]"
                    >
                      Бүх илэрцийг дэлгүүр дээр үзэх →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden bg-[#1C1917]/70 backdrop-blur-xs"
          onClick={() => setMobileOpen(false)}
        >
          <div
            className="flex h-[100dvh] w-[88%] max-w-sm flex-col bg-[#FBF9F5] border-r border-[#B89352]/40 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E6D9CC] px-5 py-4">
              <div>
                <p className="font-serif text-xl font-semibold tracking-[0.18em] text-[#1C1917]">
                  GOLDEN <span className="text-[#B89352] italic font-normal">BEAUTY</span>
                </p>
                <p className="text-[9px] uppercase tracking-[0.24em] text-[#7A6A58]">
                  Seoul Luxury K-Beauty
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Цэс хаах"
                className="flex h-10 w-10 items-center justify-center border border-[#E6D9CC] text-[#1C1917]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <div className="grid grid-cols-2 gap-2.5 pb-5 border-b border-[#E6D9CC]">
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 border border-[#E6D9CC] bg-[#F3ECE1]/60 py-2.5 text-xs font-medium text-[#1C1917]"
                >
                  <User className="h-3.5 w-3.5 text-[#B89352]" />
                  Бүртгэл
                </Link>
                <Link
                  href="/orders"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-center gap-2 border border-[#E6D9CC] bg-[#F3ECE1]/60 py-2.5 text-xs font-medium text-[#1C1917]"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[#B89352]" />
                  Захиалгууд
                </Link>
              </div>

              <nav className="mt-2">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block border-b border-[#E6D9CC]/70 py-3.5 font-serif text-lg tracking-[0.06em] text-[#1C1917] hover:text-[#B89352]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B89352]">
                  Ангилал
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {rootCategories.map((cat) => (
                    <Link
                      key={cat.id}
                      href={`/shop?category=${cat.id}`}
                      onClick={() => setMobileOpen(false)}
                      className="border border-[#E6D9CC] bg-[#F3ECE1]/60 px-3 py-1.5 text-xs text-[#1C1917]"
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B89352]">
                  Брэндүүд
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  {brands.map((brand) => (
                    <Link
                      key={brand.slug}
                      href={`/shop?brand=${brand.slug}`}
                      onClick={() => setMobileOpen(false)}
                      className="truncate border border-[#E6D9CC] bg-[#F3ECE1]/60 px-3 py-2 text-xs font-medium text-[#1C1917]"
                    >
                      {brand.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-[#173B34] px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] text-[11px] text-[#FDFBF8]/85">
              <p className="text-[#F4E3D7] uppercase tracking-[0.2em]">GEM MALL 2F #211</p>
              <p className="mt-1">
                Утас: <a href="tel:80114014" className="underline">8011-4014</a> · Хүргэлт 6,000₮
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
