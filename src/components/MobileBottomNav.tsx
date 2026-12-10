"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Layers, Percent, ShoppingBag, Store } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function MobileBottomNav() {
  const pathname = usePathname();
  const { cartCount, hydrated, setCartDrawerOpen } = useStore();

  if (pathname.startsWith("/products/") || pathname.startsWith("/checkout")) {
    return null;
  }

  const navItems = [
    { href: "/", label: "Нүүр", icon: Home, match: pathname === "/" },
    { href: "/shop", label: "Дэлгүүр", icon: Store, match: pathname === "/shop" },
    { href: "/shop?sale=1", label: "Хямдрал", icon: Percent, match: false },
    { href: "/shop?category=354699", label: "Ком багц", icon: Layers, match: false },
  ];

  return (
    <nav
      aria-label="Гар утасны доод цэс"
      className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-[#E6D9CC] bg-[#FBF9F5]/96 backdrop-blur-md lg:hidden pb-[env(safe-area-inset-bottom)]"
    >
      <div className="grid grid-cols-5 h-15">
        {navItems.map(({ href, label, icon: Icon, match }) => (
          <Link
            key={href}
            href={href}
            className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
              match ? "text-[#1C1917]" : "text-[#7A6A58] hover:text-[#1C1917]"
            }`}
          >
            {match && <span className="absolute top-0 inset-x-4 h-[2px] bg-[#D97757]" />}
            <Icon className="h-[18px] w-[18px]" strokeWidth={match ? 2 : 1.6} />
            <span className="text-[10px] font-medium tracking-wide">{label}</span>
          </Link>
        ))}

        <button
          type="button"
          onClick={() => setCartDrawerOpen(true)}
          className="relative flex flex-col items-center justify-center gap-1 text-[#1C1917]"
        >
          <span className="relative">
            <ShoppingBag className="h-[18px] w-[18px]" strokeWidth={1.7} />
            {hydrated && cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#D97757] px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            )}
          </span>
          <span className="text-[10px] font-medium tracking-wide">Сагс</span>
        </button>
      </div>
    </nav>
  );
}
