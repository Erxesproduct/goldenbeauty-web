import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProductDetailClient } from "@/components/ProductDetailClient";
import { getAllProducts, getProductBySlugOrId, getRelatedProducts } from "@/lib/catalog";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlugOrId(slug);
  if (!product) return { title: "Бүтээгдэхүүн олдсонгүй" };
  return {
    title: `${product.name} — ${product.brandName}`,
    description: product.shortDescription,
    openGraph: {
      title: `${product.name} | Golden Beauty Store`,
      description: product.shortDescription,
      images: product.images[0] ? [{ url: product.images[0] }] : [],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlugOrId(slug);
  if (!product) notFound();

  const related = getRelatedProducts(product, 4);
  return <ProductDetailClient product={product} relatedProducts={related} />;
}
