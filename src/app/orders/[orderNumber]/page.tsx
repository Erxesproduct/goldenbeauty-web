"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { AlertCircle, CheckCircle2, Printer, QrCode, Receipt, Truck } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { ORDER_STATUS_FLOW, getDeliveryZone, getOrderStatusMeta } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export default function OrderConfirmationPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = decodeURIComponent(params.orderNumber || "");
  const { hydrated, getOrderByNumber } = useStore();
  const order = getOrderByNumber(orderNumber);

  if (!hydrated) {
    return (
      <div className="bg-[#FBF9F5] py-24 text-center text-sm text-[#7A6A58]">
        Ачааллаж байна...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="bg-[#FBF9F5] py-24 px-4 text-center">
        <h1 className="font-serif text-3xl text-[#1C1917]">Захиалга олдсонгүй</h1>
        <Link
          href="/orders"
          className="mt-6 inline-block bg-[#1C1917] px-7 py-3 text-xs uppercase tracking-[0.2em] text-[#E5D2AE]"
        >
          Захиалгууд руу буцах
        </Link>
      </div>
    );
  }

  const currentStatus = getOrderStatusMeta(order.status);
  const zone = getDeliveryZone(order.deliveryZone);
  const progressSteps = ORDER_STATUS_FLOW.filter((s) => s.code !== "cancelled");

  return (
    <div className="bg-[#FBF9F5] py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-7">
        <div className="border border-[#B89352]/60 bg-[#1C1917] p-6 sm:p-8 text-[#FBF9F5]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#E5D2AE]">
                <CheckCircle2 className="h-4 w-4 text-[#B89352]" /> Order Confirmed
              </div>
              <h1 className="mt-2 font-serif text-2xl sm:text-4xl font-medium break-all sm:break-normal">
                Захиалга #{order.orderNumber}
              </h1>
              <p className="mt-1.5 text-xs text-[#FBF9F5]/75">
                {new Date(order.createdAt).toLocaleString("mn-MN")} ·{" "}
                <strong className="text-[#E5D2AE]">{currentStatus.labelMn}</strong>
              </p>
            </div>
            <button
              type="button"
              onClick={() => window.print()}
              className="no-print inline-flex items-center gap-2 border border-[#B89352] px-5 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#E5D2AE] hover:bg-[#B89352] hover:text-[#1C1917] self-start"
            >
              <Printer className="h-4 w-4" /> Баримт хэвлэх
            </button>
          </div>
        </div>

        <section className="border border-[#E6D9CC] bg-white p-5 sm:p-7">
          <div className="flex items-center gap-2">
            <Truck className="h-4 w-4 text-[#B89352]" />
            <h2 className="font-serif text-2xl text-[#1C1917]">Захиалгын төлөв</h2>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-5">
            {progressSteps.map((step) => {
              const isCurrent = currentStatus.code === step.code;
              const reached = currentStatus.stepIndex >= step.stepIndex;
              return (
                <div
                  key={step.code}
                  className={`border p-3 ${
                    isCurrent
                      ? "border-[#1C1917] bg-[#1C1917] text-[#E5D2AE]"
                      : reached
                        ? "border-[#B89352] bg-[#F3ECE1]/60 text-[#1C1917]"
                        : "border-[#E6D9CC] bg-[#FBF9F5] text-[#7A6A58]"
                  }`}
                >
                  <p className="text-[10px] uppercase tracking-[0.18em]">0{step.stepIndex}</p>
                  <p className="mt-1 text-xs font-semibold">{step.labelMn}</p>
                </div>
              );
            })}
          </div>
        </section>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <section className="border border-[#E6D9CC] bg-white p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <QrCode className="h-5 w-5 text-[#B89352]" />
                <h2 className="font-serif text-2xl text-[#1C1917]">
                  {order.paymentMethod === "qpay" ? "QPay Нэхэмжлэх" : "Дансаар шилжүүлэх"}
                </h2>
              </div>
              <span className="font-bold text-[#B89352]">{formatMnt(order.totalMnt)}</span>
            </div>
            {order.qpayInvoice && (
              <>
                {order.qpayInvoice.mode === "architecture_preview" && (
                  <div className="flex items-start gap-2 border border-[#B89352] bg-[#F3ECE1]/60 p-3 text-xs text-[#1C1917]">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B89352]" />
                    <span>
                      <strong>erxes Admin хүлээгдэж байна:</strong> Live QPay QR үүсгэхийн тулд{" "}
                      <code>Settings → Payments → QPay</code> хэсэгт мерчант холбоно уу.
                    </span>
                  </div>
                )}
                <div className="grid grid-cols-2 gap-2">
                  {order.qpayInvoice.deepLinks.slice(0, 8).map((bank) => (
                    <a
                      key={bank.name}
                      href={bank.link}
                      className="border border-[#E6D9CC] bg-[#FBF9F5] px-3 py-2 text-center text-xs font-medium text-[#1C1917] hover:border-[#B89352]"
                    >
                      {bank.description}
                    </a>
                  ))}
                </div>
              </>
            )}
          </section>

          <section className="border border-[#E6D9CC] bg-white p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Receipt className="h-5 w-5 text-[#B89352]" />
                <h2 className="font-serif text-2xl text-[#1C1917]">eBarimt Баримт</h2>
              </div>
              <span className="border border-[#B89352]/60 px-2.5 py-0.5 text-[10px] uppercase">
                {order.ebarimt.type === "organization" ? "Байгууллага" : "Хувь хүн"}
              </span>
            </div>
            {order.ebarimt.mode === "architecture_preview" && (
              <div className="flex items-start gap-2 border border-[#B89352] bg-[#F3ECE1]/60 p-3 text-xs text-[#1C1917]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B89352]" />
                <span>
                  <strong>PosAPI 3.0 хүлээгдэж байна:</strong>{" "}
                  <code>Settings → Integrations → eBarimt (PosAPI)</code> холбогдсоноор сугалааны
                  дугаар олгогдоно.
                </span>
              </div>
            )}
            <dl className="divide-y divide-[#E6D9CC] text-xs">
              <div className="flex justify-between gap-3 py-2">
                <dt className="text-[#7A6A58] shrink-0">ДДТД</dt>
                <dd className="font-mono break-all text-right">{order.ebarimt.ddtd}</dd>
              </div>
              {order.ebarimt.companyRegister && (
                <div className="flex justify-between py-2">
                  <dt className="text-[#7A6A58]">Байгууллагын РД</dt>
                  <dd className="font-semibold">{order.ebarimt.companyRegister}</dd>
                </div>
              )}
              <div className="flex justify-between py-2">
                <dt className="text-[#7A6A58]">Нийт дүн</dt>
                <dd className="font-bold">{formatMnt(order.ebarimt.totalAmountMnt)}</dd>
              </div>
              <div className="flex justify-between py-2">
                <dt className="text-[#7A6A58]">НӨАТ (10%)</dt>
                <dd>{formatMnt(order.ebarimt.vatAmountMnt)}</dd>
              </div>
            </dl>
          </section>
        </div>

        {/* Printable Order Summary */}
        <section className="border border-[#E6D9CC] bg-white p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-4 border-b border-[#E6D9CC] pb-5 sm:grid-cols-2 text-xs">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B89352]">
                Хүлээн авагч
              </p>
              <p className="mt-1.5 font-serif text-lg text-[#1C1917]">{order.customer.fullName}</p>
              <p className="text-[#7A6A58]">Утас: {order.customer.phone}</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B89352]">
                Хүргэлт
              </p>
              <p className="mt-1.5 font-semibold text-[#1C1917]">{zone.nameMn}</p>
              <p className="text-[#7A6A58]">
                {order.customer.district}, {order.customer.addressLine}
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3">
            {order.items.map((item) => (
              <div
                key={`${item.productId}-${item.selectedOption || "default"}`}
                className="flex items-start justify-between gap-3 border-b border-[#E6D9CC]/60 pb-3 text-xs"
              >
                <div className="min-w-0">
                  <p className="font-medium text-[#1C1917]">{item.name}</p>
                  <p className="text-[11px] text-[#7A6A58]">
                    {item.brandName} · {item.quantity} × {formatMnt(item.unitPrice)}
                  </p>
                </div>
                <span className="shrink-0 font-bold text-[#1C1917]">
                  {formatMnt(item.lineTotal)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex justify-end">
            <div className="w-full max-w-xs space-y-1.5 text-sm">
              <div className="flex justify-between text-[#7A6A58]">
                <span>Бүтээгдэхүүний дүн</span>
                <span>{formatMnt(order.subtotalMnt)}</span>
              </div>
              <div className="flex justify-between text-[#7A6A58]">
                <span>Хүргэлтийн төлбөр</span>
                <span>{order.deliveryFeeMnt === 0 ? "0₮" : formatMnt(order.deliveryFeeMnt)}</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-[#E6D9CC] text-base font-bold text-[#1C1917]">
                <span>Нийт дүн</span>
                <span className="text-[#B89352]">{formatMnt(order.totalMnt)}</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
