import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Бидний тухай & GEM MALL салбар",
  description:
    "Golden Beauty Store — 25 эмийн сангийн хойд талд GEM MALL 2-давхарт 211 тоот. Утас: 80114014.",
};

export default function AboutPage() {
  const { shop } = catalog;

  return (
    <div className="bg-[#FBF9F5]">
      <section className="bg-[#173B34] py-16 sm:py-22 text-[#FDFBF8] border-b border-[#C89B3C]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E5D2AE]">
            About Golden Beauty Store
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-6xl font-medium max-w-3xl">
            БНСУ-ын албан ёсны гоо сайхны дэлгүүр
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#FBF9F5]/80">
            {shop.description}
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="border border-[#E6D9CC] bg-white p-6">
            <MapPin className="h-5 w-5 text-[#B89352]" />
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[#7A6A58]">Салбарын хаяг</p>
            <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#1C1917]">
              {shop.address}
            </p>
          </div>
          <div className="border border-[#E6D9CC] bg-white p-6">
            <Phone className="h-5 w-5 text-[#B89352]" />
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[#7A6A58]">Холбогдох утас</p>
            <a
              href={`tel:${shop.phone}`}
              className="mt-1.5 block font-serif text-2xl font-medium text-[#1C1917] hover:text-[#B89352]"
            >
              {shop.phone}
            </a>
          </div>
          <div className="border border-[#E6D9CC] bg-white p-6">
            <Mail className="h-5 w-5 text-[#B89352]" />
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[#7A6A58]">Имэйл</p>
            <a
              href={`mailto:${shop.email}`}
              className="mt-1.5 block text-sm font-medium text-[#1C1917] hover:text-[#B89352] break-all"
            >
              {shop.email}
            </a>
          </div>
          <div className="border border-[#E6D9CC] bg-white p-6">
            <Instagram className="h-5 w-5 text-[#B89352]" />
            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[#7A6A58]">Сошиал сувгууд</p>
            <div className="mt-2 space-y-1.5 text-xs font-medium">
              <a
                href={shop.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#1C1917] hover:text-[#B89352]"
              >
                <Instagram className="h-3.5 w-3.5" /> @goldenbeauty.mn
              </a>
              <a
                href={shop.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[#1C1917] hover:text-[#B89352]"
              >
                <Facebook className="h-3.5 w-3.5" /> Goldenshop.mn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/shop"
            className="inline-block bg-[#1C1917] px-9 py-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#E5D2AE] hover:bg-[#B89352] hover:text-[#1C1917]"
          >
            Бүх бүтээгдэхүүн үзэх
          </Link>
        </div>
      </section>
    </div>
  );
}
