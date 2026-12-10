import rawCatalog from "@/data/catalog.json";
import type {
  BrandRecord,
  CatalogData,
  CategoryNode,
  ProductRecord,
} from "@/lib/types";

export const catalog = rawCatalog as unknown as CatalogData;

export function formatMnt(amount: number): string {
  return `${Math.round(amount).toLocaleString("en-US")}₮`;
}

export function getEffectivePrice(product: ProductRecord): number {
  return product.salePrice !== null && product.salePrice < product.price
    ? product.salePrice
    : product.price;
}

export function getAllProducts(): ProductRecord[] {
  return catalog.products;
}

export function getProductById(id: number): ProductRecord | undefined {
  return catalog.products.find((p) => p.id === id);
}

export function getProductBySlugOrId(param: string): ProductRecord | undefined {
  const numeric = Number(param);
  if (Number.isInteger(numeric) && numeric > 0) return getProductById(numeric);
  const bySlug = catalog.products.find((p) => p.slug === param);
  if (bySlug) return bySlug;
  const trailing = Number(param.split("-").pop());
  if (Number.isInteger(trailing) && trailing > 0) return getProductById(trailing);
  return undefined;
}

export function getRootCategories(): CategoryNode[] {
  return catalog.categories;
}

export function getSkinConcernSubcategories(): CategoryNode[] {
  const skinConcernRoot = catalog.categories.find((c) => c.id === 354657);
  return skinConcernRoot?.children || [];
}

export function getProductsInCategory(categoryId: number): ProductRecord[] {
  return catalog.products.filter(
    (p) =>
      p.categoryId === categoryId ||
      p.categoryIds.includes(categoryId) ||
      p.rootCategoryId === categoryId ||
      p.rootCategoryIds.includes(categoryId)
  );
}

export function getBestsellers(limit = 8): ProductRecord[] {
  return catalog.products
    .filter((p) => p.isBestseller)
    .sort((a, b) => (a.bestsellerRank ?? 999) - (b.bestsellerRank ?? 999))
    .slice(0, limit);
}

export function getSaleProducts(limit = 8): ProductRecord[] {
  return [...catalog.products]
    .filter((p) => p.isOnSale)
    .sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0))
    .slice(0, limit);
}

export function getSkincareSets(limit = 6): ProductRecord[] {
  return catalog.products
    .filter((p) => p.isSet)
    .sort((a, b) => (b.discountPercent ?? 0) - (a.discountPercent ?? 0))
    .slice(0, limit);
}

export function getNewArrivals(limit = 8): ProductRecord[] {
  return [...catalog.products]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, limit);
}

export function getBrands(): BrandRecord[] {
  return catalog.brands;
}

export function getProductsByBrandSlug(slug: string): ProductRecord[] {
  return catalog.products.filter((p) => p.brandSlug === slug);
}

export function getRelatedProducts(product: ProductRecord, limit = 4): ProductRecord[] {
  return catalog.products
    .filter(
      (p) =>
        p.id !== product.id &&
        (p.brandSlug === product.brandSlug || p.rootCategoryId === product.rootCategoryId)
    )
    .sort((a, b) => {
      const aScore =
        (a.brandSlug === product.brandSlug ? 2 : 0) +
        (a.rootCategoryId === product.rootCategoryId ? 1 : 0);
      const bScore =
        (b.brandSlug === product.brandSlug ? 2 : 0) +
        (b.rootCategoryId === product.rootCategoryId ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}
