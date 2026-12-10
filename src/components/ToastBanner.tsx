"use client";

import React from "react";
import { Check } from "lucide-react";
import { useStore } from "@/lib/store-context";

export function ToastBanner() {
  const { toastMessage } = useStore();
  if (!toastMessage) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed inset-x-4 bottom-20 sm:inset-x-auto sm:bottom-6 sm:right-6 z-50 flex items-center gap-3 border border-[#B89352]/70 bg-[#1C1917] px-4 sm:px-5 py-3.5 text-xs tracking-wide text-[#FBF9F5] shadow-2xl"
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center border border-[#B89352] text-[#E5D2AE]">
        <Check className="h-3 w-3" />
      </span>
      <span className="leading-snug">{toastMessage}</span>
    </div>
  );
}
