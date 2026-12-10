import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CreditCard, Truck } from "lucide-react";
import { catalog, formatMnt } from "@/lib/catalog";
import { DELIVERY_ZONES, ORDER_STATUS_FLOW } from "@/lib/order-config";

export const metadata: Metadata = {
  title: "Хүргэлт & Төлбөрийн нөхцөл",
  description:
    "Golden Beauty Store хүргэлтийн бүс (6,000₮, 24–48 цаг), GEM Mall 2F #211 pickup, QPay болон eBarimt нөхцөл.",
};

export default function DeliveryPage() {
  const { shop } = catalog;

  return (
    <div className="bg-[#FBF9F5]">
      <section className="bg-[#173B34] py-14 sm:py-20 text-[#FDFBF8] border-b border-[#C89B3C]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E5D2AE]">
            Delivery &amp; Payment Policies
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium">
            Хүргэлт, төлбөр ба захиалгын төлөв
          </h1>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 space-y-14">
        <section>
          <div className="flex items-center gap-2.5">
            <Truck className="h-5 w-5 text-[#B89352]" />
            <h2 className="font-serif text-3xl font-medium text-[#1C1917]">
              Хүргэлтийн бүс ба тариф
            </h2>
          </div>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#7A6A58]">
            {shop.deliveryPolicy} · {shop.paymentPolicy}
          </p>

          <div className="mt-7 grid grid-cols-1 gap-5 md:grid-cols-3">
            {DELIVERY_ZONES.map((zone) => (
              <div
                key={zone.code}
                className="flex flex-col justify-between border border-[#E6D9CC] bg-white p-6"
              >
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B89352]">
                    {zone.provider}
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#1C1917]">
                    {zone.nameMn}
                  </h3>
                  <p className="mt-3 text-2xl font-bold text-[#1C1917]">
                    {zone.feeMnt === 0 ? "Үнэгүй (0₮)" : formatMnt(zone.feeMnt)}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#7A6A58]">{zone.coverageMn}</p>
                </div>
                <p className="mt-5 border-t border-[#E6D9CC] pt-3 text-[11px] text-[#7A6A58]">
                  Хугацаа: {zone.estimatedTimeMn}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="border border-[#E6D9CC] bg-white p-6 sm:p-8">
          <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B89352]">
            Order Lifecycle
          </p>
          <h2 className="mt-1.5 font-serif text-3xl font-medium text-[#1C1917]">
            Захиалгын 5 үе шаттай төлөв
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled").map((st) => (
              <div key={st.code} className="border border-[#E6D9CC] bg-[#FBF9F5] p-4">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#B89352]">
                  0{st.stepIndex}
                </p>
                <p className="mt-1 font-serif text-lg font-medium text-[#1C1917]">{st.labelMn}</p>
                <p className="mt-1.5 text-xs leading-relaxed text-[#7A6A58]">{st.descriptionMn}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="payment" className="border border-[#E6D9CC] bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <CreditCard className="h-5 w-5 text-[#B89352]" />
            <h2 className="font-serif text-2xl font-medium text-[#1C1917]">
              Төлбөрийн нөхцөл (QPay &amp; eBarimt)
            </h2>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-[#1C1917]/80">{shop.paymentPolicy}</p>
          <p className="mt-3 text-xs text-[#7A6A58]">
            QPay QR / Монголын бүх банкны апп болон eBarimt (Хувь хүн / Байгууллага 7 оронтой РД)
            дэмжих архитектур бэлэн.
          </p>
        </section>

        <div className="text-center">
          <Link
            href="/orders"
            className="inline-block bg-[#1C1917] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5D2AE] hover:bg-[#B89352] hover:text-[#1C1917]"
          >
            Захиалга хянах
          </Link>
        </div>
      </div>
    </div>
  );
}
