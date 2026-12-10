import React from "react";
import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";

export function Footer() {
  const { shop, categories, brands } = catalog;

  return (
    <footer className="bg-[#1C1917] text-[#FBF9F5] border-t border-[#B89352]/35 pb-20 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 pt-12 pb-10 sm:pt-16 sm:pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-12 lg:gap-10">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-4 space-y-4">
            <div>
              <Link
                href="/"
                className="font-serif text-2xl sm:text-3xl font-semibold tracking-[0.18em] text-[#FBF9F5]"
              >
                GOLDEN <span className="text-[#B89352] italic font-normal">BEAUTY</span>
              </Link>
              <p className="mt-1 text-[10px] uppercase tracking-[0.26em] text-[#E5D2AE]">
                Seoul Luxury, Curated in Gold.
              </p>
            </div>

            <p className="text-xs leading-relaxed text-[#FBF9F5]/75">{shop.description}</p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={shop.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#B89352]/50 px-3.5 py-2 text-[11px] text-[#FBF9F5] transition-colors hover:border-[#B89352] hover:bg-[#B89352] hover:text-[#1C1917]"
              >
                <Instagram className="h-3.5 w-3.5" />
                @goldenbeauty.mn
              </a>
              <a
                href={shop.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#B89352]/50 px-3.5 py-2 text-[11px] text-[#FBF9F5] transition-colors hover:border-[#B89352] hover:bg-[#B89352] hover:text-[#1C1917]"
              >
                <Facebook className="h-3.5 w-3.5" />
                Goldenshop.mn
              </a>
            </div>
          </div>

          {/* Categories */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-serif text-lg font-medium text-[#E5D2AE]">Ангилал</h3>
            <div className="mt-2 h-px w-8 bg-[#B89352]/70" />
            <ul className="mt-4 space-y-2 text-xs text-[#FBF9F5]/75">
              {categories.slice(0, 8).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/shop?category=${cat.id}`}
                    className="transition-colors hover:text-[#E5D2AE]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Brands */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-serif text-lg font-medium text-[#E5D2AE]">Брэндүүд</h3>
            <div className="mt-2 h-px w-8 bg-[#B89352]/70" />
            <ul className="mt-4 space-y-2 text-xs text-[#FBF9F5]/75">
              {brands.map((b) => (
                <li key={b.slug}>
                  <Link
                    href={`/shop?brand=${b.slug}`}
                    className="uppercase tracking-[0.1em] transition-colors hover:text-[#E5D2AE]"
                  >
                    {b.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-serif text-lg font-medium text-[#E5D2AE]">Үйлчилгээ</h3>
            <div className="mt-2 h-px w-8 bg-[#B89352]/70" />
            <ul className="mt-4 space-y-2.5 text-xs text-[#FBF9F5]/75">
              <li>
                <Link href="/delivery" className="hover:text-[#E5D2AE]">
                  Хүргэлтийн нөхцөл
                </Link>
              </li>
              <li>
                <Link href="/delivery#payment" className="hover:text-[#E5D2AE]">
                  Төлбөр &amp; QPay
                </Link>
              </li>
              <li>
                <Link href="/orders" className="hover:text-[#E5D2AE]">
                  Захиалга хянах
                </Link>
              </li>
              <li>
                <Link href="/journal" className="hover:text-[#E5D2AE]">
                  Мэдээ &amp; Зөвлөгөө
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#E5D2AE]">
                  Дэлгүүрийн хаяг
                </Link>
              </li>
              <li>
                <Link href="/account" className="hover:text-[#E5D2AE]">
                  Миний бүртгэл
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-1 lg:col-span-2">
            <h3 className="font-serif text-lg font-medium text-[#E5D2AE]">Холбоо барих</h3>
            <div className="mt-2 h-px w-8 bg-[#B89352]/70" />
            <ul className="mt-4 space-y-3 text-xs text-[#FBF9F5]/75">
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B89352]" />
                <a href={`tel:${shop.phone}`} className="hover:text-[#E5D2AE]">
                  {shop.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B89352]" />
                <a href={`mailto:${shop.email}`} className="hover:text-[#E5D2AE] break-all">
                  {shop.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B89352]" />
                <span className="leading-relaxed">{shop.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 sm:mt-14 border-t border-[#B89352]/25 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-[11px] text-[#7A6A58]">
          <p>© {new Date().getFullYear()} Golden Beauty Store (goldenbeauty.mn). Бүх эрх хуулиар хамгаалагдсан.</p>
          <div className="flex flex-wrap items-center gap-2 uppercase tracking-[0.14em] text-[9.5px] text-[#E5D2AE]/80">
            <span className="border border-[#B89352]/40 px-2.5 py-1">QPay Ready</span>
            <span className="border border-[#B89352]/40 px-2.5 py-1">eBarimt Ready</span>
            <span className="border border-[#B89352]/40 px-2.5 py-1">24–48ц · 6,000₮</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
