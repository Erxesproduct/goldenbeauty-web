import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CreditCard,
  Facebook,
  Instagram,
  MapPin,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { HeroSection } from "@/components/HeroSection";
import { ProductCard } from "@/components/ProductCard";
import { SkinConcernBrowser } from "@/components/SkinConcernBrowser";
import {
  catalog,
  getBestsellers,
  getBrands,
  getNewArrivals,
  getProductsInCategory,
  getRootCategories,
  getSaleProducts,
  getSkincareSets,
} from "@/lib/catalog";

export default function HomePage() {
  const categories = getRootCategories();
  const brands = getBrands();
  const sets = getSkincareSets(6);
  const saleProducts = getSaleProducts(8);
  const bestsellers = getBestsellers(8);
  const newArrivals = getNewArrivals(4);

  const heroProducts = [
    newArrivals[0] || saleProducts[0],
    sets[0] || saleProducts[1],
    sets.find((p) => p.brandSlug === "tovegan") || newArrivals[1] || saleProducts[2],
  ].filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div>
      {/* 1. Fresh Sunlit Seoul Arch Hero */}
      <HeroSection
        featuredProducts={heroProducts}
        banners={catalog.banners}
        categories={categories}
      />

      {/* 2. Shop by 9 Official Categories */}
      <section className="bg-[#FBF9F5] py-12 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B89352]">
                Explore Categories
              </p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-4xl font-medium text-[#1C1917]">
                Ангиллаар сонгох
              </h2>
            </div>
            <Link
              href="/shop"
              className="inline-flex items-center gap-1.5 border-b border-[#B89352] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] hover:text-[#B89352] self-start sm:self-auto"
            >
              Бүх 120 бүтээгдэхүүн <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-7 flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 pb-1 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-3 lg:grid-cols-5 sm:gap-4">
            {categories.map((cat) => {
              const catProducts = getProductsInCategory(cat.id);
              const thumb = cat.image || catProducts[0]?.images[0];
              return (
                <Link
                  key={cat.id}
                  href={`/shop?category=${cat.id}`}
                  className="group snap-start shrink-0 w-[44vw] max-w-[175px] sm:w-auto sm:max-w-none flex flex-col justify-between border border-[#E6D9CC] bg-white p-3.5 sm:p-4 transition-all hover:border-[#B89352]"
                >
                  <div className="aspect-square overflow-hidden bg-[#F3ECE1]/70">
                    {thumb && (
                      <img
                        src={thumb}
                        alt={cat.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-106"
                      />
                    )}
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-2">
                    <h3 className="font-serif text-base font-medium text-[#1C1917] group-hover:text-[#B89352] truncate">
                      {cat.name}
                    </h3>
                    <span className="shrink-0 text-[10px] text-[#7A6A58]">
                      {catProducts.length}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Signature Skincare & Makeup Sets (Real Discounts up to 30%) */}
      <section className="bg-[#F3ECE1]/55 py-14 sm:py-22 border-y border-[#E6D9CC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B89352]">
                Curated Sets · Up to 30% Off
              </p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium text-[#1C1917]">
                Онцгой хямдралтай ком багцууд
              </h2>
            </div>
            <Link
              href="/shop?category=354699"
              className="inline-flex items-center gap-2 border-b border-[#B89352] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] hover:text-[#B89352] self-start sm:self-auto"
            >
              Бүх ком багц <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3">
            {sets.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. 8 Authorized K-Beauty Brands */}
      <section className="bg-[#FBF9F5] py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B89352]">
                Official Korean Partners
              </p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium text-[#1C1917]">
                Албан ёсны 8 брэнд
              </h2>
            </div>
            <Link
              href="/brands"
              className="inline-flex items-center gap-2 border-b border-[#B89352] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] hover:text-[#B89352] self-start sm:self-auto"
            >
              Брэндүүдтэй танилцах <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {brands.map((brand) => (
              <Link
                key={brand.slug}
                href={`/shop?brand=${brand.slug}`}
                className="group flex flex-col justify-between border border-[#E6D9CC] bg-white p-4 sm:p-5 transition-all hover:border-[#B89352] hover:shadow-lg"
              >
                <div>
                  <div className="flex h-16 sm:h-20 items-center justify-center bg-[#FBF9F5] border border-[#E6D9CC]/70 p-3">
                    {brand.logo ? (
                      <img
                        src={brand.logo}
                        alt={brand.name}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <span className="font-serif text-lg font-bold text-[#1C1917]">
                        {brand.name}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-3.5 font-serif text-lg sm:text-xl font-medium text-[#1C1917] group-hover:text-[#B89352]">
                    {brand.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-[11px] sm:text-xs leading-relaxed text-[#7A6A58]">
                    {brand.description}
                  </p>
                </div>
                <div className="mt-3.5 flex items-center justify-between border-t border-[#E6D9CC]/70 pt-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B89352]">
                  <span>{brand.productCount} бүтээгдэхүүн</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Interactive Skin Concern Browser (Real goldenbeauty.mn Subcategories) */}
      <SkinConcernBrowser />

      {/* 6. Bestsellers */}
      <section className="bg-[#FBF9F5] py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B89352]">
                Customer Favorites
              </p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium text-[#1C1917]">
                Хамгийн их эрэлттэй
              </h2>
            </div>
            <Link
              href="/shop?sort=bestsellers"
              className="inline-flex items-center gap-2 border-b border-[#B89352] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] hover:text-[#B89352] self-start sm:self-auto"
            >
              Бүгдийг харах <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {bestsellers.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 7. Botanical Emerald Editorial Band — Certified Korean Origin & GEM Mall Flagship */}
      <section className="bg-[#173B34] py-14 sm:py-24 text-[#FDFBF8]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-[#F4E3D7]/30 p-2 sm:p-3 bg-[#225148]/50">
                <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                  <img
                    src="/images/editorial/seoul-botanical-gold.jpg"
                    alt="БНСУ-ын албан ёсны гоо сайхны бүтээгдэхүүн"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.28em] text-[#F4E3D7]">
                Golden Beauty Flagship · Ulaanbaatar
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium leading-[1.08]">
                БНСУ-ын баталгаатай чанарыг таны арьсанд.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#FDFBF8]/80">
                {catalog.shop.description}. Бид Улаанбаатар хотод GEM MALL 2-р давхарт 211 тоотод
                салбар дэлгүүртэйгээр үйл ажиллагаа явуулж, бүх бүтээгдэхүүнээ албан ёсны эрхтэйгээр
                хүргэж байна.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#F4E3D7]/25">
                <div className="rounded-2xl border border-[#F4E3D7]/25 bg-[#225148]/60 p-4">
                  <MapPin className="h-4 w-4 text-[#F4E3D7]" />
                  <p className="mt-2 font-serif text-base text-[#F4E3D7]">GEM MALL 2F #211</p>
                  <p className="mt-1 text-[11px] text-[#FDFBF8]/80">
                    25 эмийн сангийн хойд талд
                  </p>
                </div>
                <div className="rounded-2xl border border-[#F4E3D7]/25 bg-[#225148]/60 p-4">
                  <Truck className="h-4 w-4 text-[#F4E3D7]" />
                  <p className="mt-2 font-serif text-base text-[#F4E3D7]">24–48 цагт хүргэлт</p>
                  <p className="mt-1 text-[11px] text-[#FDFBF8]/80">
                    Улаанбаатар болон орон нутаг 6,000₮
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={catalog.shop.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#D97757] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-white hover:bg-[#C89B3C]"
                >
                  <Instagram className="h-4 w-4" />
                  @goldenbeauty.mn
                </a>
                <a
                  href={catalog.shop.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#F4E3D7]/55 px-5 py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F4E3D7] hover:bg-[#F4E3D7]/15"
                >
                  <Facebook className="h-4 w-4" />
                  Goldenshop.mn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. New Arrivals */}
      <section className="bg-[#FBF9F5] py-14 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B89352]">
                Fresh From Seoul
              </p>
              <h2 className="mt-1.5 font-serif text-3xl sm:text-5xl font-medium text-[#1C1917]">
                Шинэ бүтээгдэхүүнүүд
              </h2>
            </div>
            <Link
              href="/shop?sort=newest"
              className="inline-flex items-center gap-2 border-b border-[#B89352] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#1C1917] hover:text-[#B89352] self-start sm:self-auto"
            >
              Бүх шинэ бараа <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* 9. Trust & Service Pillars */}
      <section className="bg-[#F3ECE1]/60 py-12 sm:py-16 border-t border-[#E6D9CC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: "100% Албан ёсны импорт",
                desc: "БНСУ-ын олон улсын чанарын сертификаттай баталгаатай бүтээгдэхүүн.",
              },
              {
                icon: Truck,
                title: "24–48 цагийн хүргэлт",
                desc: "Төлбөр баталгаажсанаас хойш 6,000₮ тарифаар хаягаар хүргэнэ.",
              },
              {
                icon: CreditCard,
                title: "QPay & eBarimt",
                desc: "Бүх банкны апп-аар төлөх архитектур ба хувь хүн/байгууллагын баримт.",
              },
              {
                icon: Award,
                title: "GEM MALL 2F #211",
                desc: "Дэлгүүр дээр биечлэн ирж арьсны зөвлөгөө авч сонгох боломжтой.",
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="border border-[#E6D9CC] bg-white p-4 sm:p-6">
                <Icon className="h-5 w-5 text-[#B89352]" />
                <h3 className="mt-3 font-serif text-base sm:text-lg font-medium text-[#1C1917]">
                  {title}
                </h3>
                <p className="mt-1.5 text-[11px] sm:text-xs leading-relaxed text-[#7A6A58]">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
