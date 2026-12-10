"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowRight, Package, Search } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { getOrderStatusMeta } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export default function OrdersPage() {
  const router = useRouter();
  const { orders, hydrated, getOrderByNumber } = useStore();
  const [lookupCode, setLookupCode] = useState("");
  const [notFoundMsg, setNotFoundMsg] = useState<string | null>(null);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setNotFoundMsg(null);
    const trimmed = lookupCode.trim();
    if (!trimmed) return;
    const found = getOrderByNumber(trimmed);
    if (found) {
      router.push(`/orders/${found.orderNumber}`);
    } else {
      setNotFoundMsg(`"${trimmed}" дугаартай захиалга олдсонгүй. Лавлах утас: 80114014.`);
    }
  };

  return (
    <div className="bg-[#FBF9F5] min-h-[70vh]">
      <section className="bg-[#173B34] py-12 text-[#FDFBF8] border-b border-[#C89B3C]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E5D2AE]">
            Order Tracking
          </p>
          <h1 className="mt-2 font-serif text-4xl font-medium">Захиалгын түүх ба төлөв</h1>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
        <form onSubmit={handleLookup} className="border border-[#E6D9CC] bg-white p-5 sm:p-7">
          <h2 className="font-serif text-2xl text-[#1C1917]">Захиалгын дугаараар шалгах</h2>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#7A6A58]" />
              <input
                type="text"
                value={lookupCode}
                onChange={(e) => setLookupCode(e.target.value)}
                placeholder="Жишээ нь: GB-20261210-1234"
                className="w-full border border-[#E6D9CC] bg-[#FBF9F5] py-3 pl-10 pr-4 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="bg-[#1C1917] px-7 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5D2AE]"
            >
              Шалгах
            </button>
          </div>
          {notFoundMsg && <p className="mt-3 text-xs text-red-800">{notFoundMsg}</p>}
        </form>

        <div>
          <h2 className="font-serif text-2xl text-[#1C1917]">
            Миний захиалгууд ({hydrated ? orders.length : 0})
          </h2>
          {!hydrated ? (
            <p className="mt-4 text-sm text-[#7A6A58]">Ачааллаж байна...</p>
          ) : orders.length === 0 ? (
            <div className="mt-4 border border-[#E6D9CC] bg-white p-12 text-center">
              <Package className="mx-auto h-7 w-7 text-[#B89352]" />
              <p className="mt-3 font-serif text-xl">Бүртгэгдсэн захиалга алга</p>
              <Link
                href="/shop"
                className="mt-5 inline-block bg-[#1C1917] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#E5D2AE]"
              >
                Дэлгүүр үзэх
              </Link>
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {orders.map((order) => (
                <Link
                  key={order.orderNumber}
                  href={`/orders/${order.orderNumber}`}
                  className="flex flex-col gap-3 border border-[#E6D9CC] bg-white p-5 hover:border-[#B89352] sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="font-serif text-xl font-medium text-[#1C1917]">
                      {order.orderNumber}
                    </p>
                    <p className="mt-1 text-xs text-[#7A6A58]">
                      {getOrderStatusMeta(order.status).labelMn} · {order.items.length} бүтээгдэхүүн
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-lg font-bold text-[#B89352]">
                      {formatMnt(order.totalMnt)}
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#7A6A58]" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
