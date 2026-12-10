import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Мэдээ & Зөвлөгөө",
  description: "Golden Beauty Store-ийн шинэ мэдээ, урамшуулал болон K-Beauty арчилгааны зөвлөгөө.",
};

export default function JournalPage() {
  const { posts } = catalog;

  return (
    <div className="bg-[#FBF9F5]">
      <section className="bg-[#173B34] py-14 sm:py-20 text-[#FDFBF8] border-b border-[#C89B3C]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E5D2AE]">
            News &amp; K-Beauty Journal
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-medium">
            Мэдээ &amp; Зөвлөгөө
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-[#FBF9F5]/75">
            Golden Beauty Store-ийн албан ёсны мэдээ, урамшуулал болон гоо сайхны зөвлөмжүүд.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article
              key={post.id}
              className="flex flex-col border border-[#E6D9CC] bg-white overflow-hidden"
            >
              <div className="aspect-[16/10] bg-[#F3ECE1] overflow-hidden">
                <img
                  src={post.image || "/images/editorial/seoul-botanical-gold.jpg"}
                  alt={post.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#B89352]">
                    Golden Beauty News
                  </p>
                  <h2 className="mt-2 font-serif text-xl font-medium leading-snug text-[#1C1917]">
                    {post.title}
                  </h2>
                  {post.excerpt && (
                    <p className="mt-3 text-xs leading-relaxed text-[#7A6A58]">{post.excerpt}</p>
                  )}
                </div>
                <div className="mt-5 pt-4 border-t border-[#E6D9CC] flex items-center justify-between text-[11px] text-[#7A6A58]">
                  <span>
                    {post.createdAt ? new Date(post.createdAt).toLocaleDateString("mn-MN") : ""}
                  </span>
                  <Link href="/shop?sale=1" className="font-semibold text-[#B89352] hover:underline">
                    Дэлгүүр үзэх →
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
