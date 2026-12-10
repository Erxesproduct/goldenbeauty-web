"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Heart, LogOut, Package, User } from "lucide-react";
import { formatMnt } from "@/lib/catalog";
import { getOrderStatusMeta } from "@/lib/order-config";
import { useStore } from "@/lib/store-context";

export default function AccountPage() {
  const { account, hydrated } = useStore();
  return (
    <AccountInner
      key={hydrated ? `acct-${account.profile.phone}-${account.profile.fullName}` : "loading"}
    />
  );
}

function AccountInner() {
  const { account, orders, wishlist, saveAccount, signOutAccount } = useStore();
  const [fullName, setFullName] = useState(account.profile.fullName);
  const [phone, setPhone] = useState(account.profile.phone);
  const [email, setEmail] = useState(account.profile.email);
  const [district, setDistrict] = useState(account.profile.district || "Баянгол дүүрэг");
  const [addressLine, setAddressLine] = useState(account.profile.addressLine);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveAccount({
      signedIn: true,
      profile: {
        fullName: fullName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        city: "Улаанбаатар",
        district: district.trim(),
        addressLine: addressLine.trim(),
      },
    });
  };

  return (
    <div className="bg-[#FBF9F5] min-h-[70vh]">
      <section className="bg-[#173B34] py-12 text-[#FDFBF8] border-b border-[#C89B3C]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E5D2AE]">
              Client Profile
            </p>
            <h1 className="mt-2 font-serif text-4xl font-medium">Миний бүртгэл</h1>
          </div>
          {account.signedIn && (
            <button
              type="button"
              onClick={signOutAccount}
              className="inline-flex items-center gap-2 border border-[#B89352]/50 px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-[#E5D2AE] self-start"
            >
              <LogOut className="h-3.5 w-3.5" /> Гарах
            </button>
          )}
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-7 border border-[#E6D9CC] bg-white p-5 sm:p-7 space-y-4"
        >
          <div className="flex items-center gap-2.5">
            <User className="h-5 w-5 text-[#B89352]" />
            <h2 className="font-serif text-2xl text-[#1C1917]">Хэрэглэгчийн мэдээлэл</h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A6A58]">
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
              <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A6A58]">
                Утас *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="mt-1.5 w-full border border-[#E6D9CC] bg-[#FBF9F5] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A6A58]">
                Имэйл
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full border border-[#E6D9CC] bg-[#FBF9F5] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A6A58]">
                Дүүрэг / Аймаг
              </label>
              <input
                type="text"
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                className="mt-1.5 w-full border border-[#E6D9CC] bg-[#FBF9F5] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7A6A58]">
              Хүргэлтийн хаяг
            </label>
            <textarea
              rows={3}
              value={addressLine}
              onChange={(e) => setAddressLine(e.target.value)}
              className="mt-1.5 w-full border border-[#E6D9CC] bg-[#FBF9F5] px-3.5 py-2.5 text-base sm:text-sm focus:border-[#B89352] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="bg-[#1C1917] px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#E5D2AE] hover:bg-[#B89352] hover:text-[#1C1917]"
          >
            Хадгалах
          </button>
        </form>

        <div className="lg:col-span-5 space-y-5">
          <div className="border border-[#E6D9CC] bg-white p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Package className="h-4 w-4 text-[#B89352]" />
                <h2 className="font-serif text-xl text-[#1C1917]">Захиалгууд ({orders.length})</h2>
              </div>
              <Link href="/orders" className="text-xs text-[#B89352] hover:underline">
                Бүгд →
              </Link>
            </div>
            {orders.length === 0 ? (
              <p className="mt-3 text-xs text-[#7A6A58]">Захиалга алга.</p>
            ) : (
              <ul className="mt-3 divide-y divide-[#E6D9CC]">
                {orders.slice(0, 4).map((o) => (
                  <li key={o.orderNumber} className="py-2.5 flex justify-between text-xs">
                    <div>
                      <Link href={`/orders/${o.orderNumber}`} className="font-semibold text-[#1C1917]">
                        {o.orderNumber}
                      </Link>
                      <p className="text-[11px] text-[#7A6A58]">{getOrderStatusMeta(o.status).labelMn}</p>
                    </div>
                    <span className="font-bold">{formatMnt(o.totalMnt)}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border border-[#E6D9CC] bg-white p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Heart className="h-5 w-5 text-[#B89352]" />
              <div>
                <p className="font-serif text-xl text-[#1C1917]">Хүслийн жагсаалт</p>
                <p className="text-xs text-[#7A6A58]">{wishlist.length} бүтээгдэхүүн</p>
              </div>
            </div>
            <Link
              href="/wishlist"
              className="border border-[#1C1917] px-4 py-2 text-xs uppercase tracking-[0.16em]"
            >
              Үзэх
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
