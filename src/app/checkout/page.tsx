"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { CreditCard, FileText, Lock, Truck } from "lucide-react";
import { formatMnt, getEffectivePrice, getProductById } from "@/lib/catalog";
import { DELIVERY_ZONES, getDeliveryZone } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";
import type {
  DeliveryZoneCode,
  EbarimtType,
  PaymentMethodCode,
  StoredOrder,
} from "@/lib/types";

export default function CheckoutPage() {
  const { hydrated, account } = useStore();
  if (!hydrated) {
    return (
      <div className="bg-[#FBF9F5] py-24 text-center text-sm text-[#7A6A58]">
        Захиалгын хуудас ачааллаж байна...
      </div>
    );
  }
  return <CheckoutForm key={`checkout-${account.profile.phone}`} />;
}

function CheckoutForm() {
  const router = useRouter();
  const { cart, cartSubtotal, account, saveOrder, clearCart } = useStore();

  const [fullName, setFullName] = useState(account.profile.fullName);
  const [phone, setPhone] = useState(account.profile.phone);
  const [email, setEmail] = useState(account.profile.email);
  const [deliveryZone, setDeliveryZone] = useState<DeliveryZoneCode>("ub_standard");
  const [district, setDistrict] = useState(account.profile.district || "Баянгол дүүрэг");
  const [addressLine, setAddressLine] = useState(account.profile.addressLine);
  const [notes, setNotes] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodCode>("qpay");
  const [ebarimtType, setEbarimtType] = useState<EbarimtType>("individual");
  const [companyRegister, setCompanyRegister] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const activeZone = getDeliveryZone(deliveryZone);
  const totalMnt = cartSubtotal + activeZone.feeMnt;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (ebarimtType === "organization" && !/^\d{7}$/.test(companyRegister.trim())) {
      setErrorMessage("Байгууллагын регистрийн дугаар 7 оронтой тоо байх ёстой.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart,
          deliveryZone,
          paymentMethod,
          ebarimtType,
          companyRegister: ebarimtType === "organization" ? companyRegister.trim() : undefined,
          companyName: ebarimtType === "organization" ? companyName.trim() : undefined,
          customer: {
            fullName: fullName.trim(),
            phone: phone.trim(),
            email: email.trim(),
            city: deliveryZone === "countryside_cargo" ? district : "Улаанбаатар",
            district,
            addressLine:
              deliveryZone === "gem_mall_pickup"
                ? "25 эмийн сангийн хойд талд GEM MALL 2-давхарт 211 тоот"
                : addressLine.trim(),
            notes: notes.trim() || undefined,
          },
        }),
      });

      const data = (await res.json()) as { ok?: boolean; order?: StoredOrder; error?: string };
      if (!res.ok || !data.order) {
        setErrorMessage(data.error || "Захиалга үүсгэхэд алдаа гарлаа.");
        setSubmitting(false);
        return;
      }

      saveOrder(data.order);
      clearCart();
      router.push(`/orders/${data.order.orderNumber}`);
    } catch {
      setErrorMessage("Сүлжээний алдаа гарлаа. Дахин оролдоно уу.");
      setSubmitting(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="bg-[#FBF9F5] py-24 px-4">
        <div className="mx-auto max-w-md border border-[#E6D9CC] bg-white p-10 text-center">
          <h1 className="font-serif text-3xl text-[#1C1917]">Таны сагс хоосон байна</h1>
          <Link
            href="/shop"
            className="mt-6 inline-block bg-[#1C1917] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5D2AE]"
          >
            Дэлгүүр рүү буцах
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FBF9F5]">
      <section className="bg-[#1C1917] py-10 sm:py-12 text-[#FBF9F5] border-b border-[#B89352]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E5D2AE]">
            Secure Checkout
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-medium">
            Захиалга баталгаажуулах
          </h1>
        </div>
      </section>

      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-7xl px-4 py-8 sm:py-12 pb-16 sm:px-6 lg:px-8"
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            {/* Customer Info */}
            <section className="border border-[#E6D9CC] bg-white p-4 sm:p-6">
              <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B89352]">
                01 · Хүлээн авагч
              </p>
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A6A58]">
                    Овог нэр *
                  </label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1.5 w-full border border-[#E6D9CC] bg-[#FBF9F5] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A6A58]">
                    Утасны дугаар *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="mt-1.5 w-full border border-[#E6D9CC] bg-[#FBF9F5] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A6A58]">
                    Имэйл хаяг
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1.5 w-full border border-[#E6D9CC] bg-[#FBF9F5] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* Delivery Zone */}
            <section className="border border-[#E6D9CC] bg-white p-4 sm:p-6">
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[#B89352]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B89352]">
                  02 · Хүргэлтийн бүс
                </p>
              </div>
              <div className="mt-4 space-y-2.5">
                {DELIVERY_ZONES.map((zone) => {
                  const selected = deliveryZone === zone.code;
                  return (
                    <label
                      key={zone.code}
                      className={`flex cursor-pointer items-start justify-between gap-3 border p-4 ${
                        selected ? "border-[#1C1917] bg-[#F3ECE1]/60" : "border-[#E6D9CC]"
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="radio"
                          name="deliveryZone"
                          checked={selected}
                          onChange={() => {
                            setDeliveryZone(zone.code);
                            setDistrict(zone.districts[0]);
                          }}
                          className="mt-1 accent-[#1C1917]"
                        />
                        <div>
                          <p className="text-sm font-semibold text-[#1C1917]">{zone.nameMn}</p>
                          <p className="mt-0.5 text-xs text-[#7A6A58]">{zone.coverageMn}</p>
                        </div>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-[#1C1917]">
                        {zone.feeMnt === 0 ? "0₮" : formatMnt(zone.feeMnt)}
                      </span>
                    </label>
                  );
                })}
              </div>

              {deliveryZone !== "gem_mall_pickup" && (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A6A58]">
                      Дүүрэг / Аймаг *
                    </label>
                    <select
                      value={district}
                      onChange={(e) => setDistrict(e.target.value)}
                      className="mt-1.5 w-full border border-[#E6D9CC] bg-[#FBF9F5] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
                    >
                      {activeZone.districts.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A6A58]">
                      Тэмдэглэл
                    </label>
                    <input
                      type="text"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Орцны код, нэмэлт утас..."
                      className="mt-1.5 w-full border border-[#E6D9CC] bg-[#FBF9F5] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A6A58]">
                      Дэлгэрэнгүй хаяг *
                    </label>
                    <textarea
                      required
                      rows={2}
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      placeholder="Хороо, байр, орц, давхар, тоот..."
                      className="mt-1.5 w-full border border-[#E6D9CC] bg-[#FBF9F5] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </section>

            {/* Payment */}
            <section className="border border-[#E6D9CC] bg-white p-4 sm:p-6">
              <div className="flex items-center gap-2">
                <CreditCard className="h-4 w-4 text-[#B89352]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B89352]">
                  03 · Төлбөрийн хэлбэр
                </p>
              </div>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label
                  className={`flex cursor-pointer items-start gap-3 border p-4 ${
                    paymentMethod === "qpay" ? "border-[#1C1917] bg-[#F3ECE1]/60" : "border-[#E6D9CC]"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "qpay"}
                    onChange={() => setPaymentMethod("qpay")}
                    className="mt-1 accent-[#1C1917]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#1C1917]">QPay QR / Банкны апп</p>
                    <p className="mt-0.5 text-xs text-[#7A6A58]">Бүх банкны апп-аар шууд төлөх</p>
                  </div>
                </label>
                <label
                  className={`flex cursor-pointer items-start gap-3 border p-4 ${
                    paymentMethod === "bank_transfer"
                      ? "border-[#1C1917] bg-[#F3ECE1]/60"
                      : "border-[#E6D9CC]"
                  }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === "bank_transfer"}
                    onChange={() => setPaymentMethod("bank_transfer")}
                    className="mt-1 accent-[#1C1917]"
                  />
                  <div>
                    <p className="text-sm font-semibold text-[#1C1917]">Дансаар шилжүүлэх</p>
                    <p className="mt-0.5 text-xs text-[#7A6A58]">100% төлбөрөөр баталгаажна</p>
                  </div>
                </label>
              </div>
            </section>

            {/* eBarimt */}
            <section className="border border-[#E6D9CC] bg-white p-4 sm:p-6">
              <div className="flex items-center gap-2">
                <FileText className="h-4 w-4 text-[#B89352]" />
                <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B89352]">
                  04 · eBarimt Цахим баримт
                </p>
              </div>
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setEbarimtType("individual")}
                  className={`flex-1 border py-3 text-xs font-semibold uppercase tracking-[0.16em] ${
                    ebarimtType === "individual"
                      ? "border-[#1C1917] bg-[#1C1917] text-[#E5D2AE]"
                      : "border-[#E6D9CC] bg-[#FBF9F5]"
                  }`}
                >
                  Хувь хүн
                </button>
                <button
                  type="button"
                  onClick={() => setEbarimtType("organization")}
                  className={`flex-1 border py-3 text-xs font-semibold uppercase tracking-[0.16em] ${
                    ebarimtType === "organization"
                      ? "border-[#1C1917] bg-[#1C1917] text-[#E5D2AE]"
                      : "border-[#E6D9CC] bg-[#FBF9F5]"
                  }`}
                >
                  Байгууллага (B2B)
                </button>
              </div>

              {ebarimtType === "organization" && (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A6A58]">
                      Байгууллагын РД (7 оронтой) *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={7}
                      value={companyRegister}
                      onChange={(e) => setCompanyRegister(e.target.value.replace(/\D/g, ""))}
                      placeholder="1234567"
                      className="mt-1.5 w-full border border-[#E6D9CC] bg-[#FBF9F5] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-[#7A6A58]">
                      Байгууллагын нэр
                    </label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="mt-1.5 w-full border border-[#E6D9CC] bg-[#FBF9F5] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
                    />
                  </div>
                </div>
              )}
            </section>
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 border border-[#B89352]/60 bg-white p-5 sm:p-6 space-y-5">
              <h2 className="font-serif text-2xl text-[#1C1917]">Таны захиалга</h2>
              <ul className="divide-y divide-[#E6D9CC] max-h-72 overflow-y-auto">
                {cart.map((item) => {
                  const p = getProductById(item.productId);
                  if (!p) return null;
                  const price = getEffectivePrice(p);
                  return (
                    <li
                      key={`${item.productId}-${item.selectedOption || "default"}`}
                      className="flex items-center gap-3 py-3 first:pt-0"
                    >
                      <div className="h-14 w-14 shrink-0 overflow-hidden bg-[#F3ECE1]">
                        {p.images[0] && (
                          <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover" />
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-sm text-[#1C1917]">{p.name}</p>
                        <p className="text-xs text-[#7A6A58]">
                          {item.quantity} × {formatMnt(price)}
                        </p>
                      </div>
                      <span className="text-sm font-bold">{formatMnt(price * item.quantity)}</span>
                    </li>
                  );
                })}
              </ul>

              <div className="space-y-2 border-y border-[#E6D9CC] py-4 text-sm">
                <div className="flex justify-between">
                  <span>Бүтээгдэхүүний дүн</span>
                  <span>{formatMnt(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Хүргэлт</span>
                  <span>{activeZone.feeMnt === 0 ? "0₮" : formatMnt(activeZone.feeMnt)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#7A6A58]">
                  <span>НӨАТ (10% багтсан)</span>
                  <span>{formatMnt(Math.round(totalMnt / 11))}</span>
                </div>
                <div className="flex justify-between pt-2 text-lg font-bold text-[#1C1917]">
                  <span>Нийт төлөх</span>
                  <span className="text-[#B89352]">{formatMnt(totalMnt)}</span>
                </div>
              </div>

              {errorMessage && (
                <div className="border border-red-800 bg-red-50 px-4 py-3 text-xs text-red-900">
                  {errorMessage}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 bg-[#1C1917] py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5D2AE] hover:bg-[#B89352] hover:text-[#1C1917] disabled:opacity-60"
              >
                <Lock className="h-3.5 w-3.5" />
                {submitting ? "Захиалга үүсгэж байна..." : "Захиалга баталгаажуулах"}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
