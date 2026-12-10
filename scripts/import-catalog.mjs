import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import sanitize from "sanitize-html";

const API = "https://api.zochil.io/v3/storefront";
const DOMAIN = "goldenbeauty.mn";
const SHOP_ID = 311;

const clean = (v) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "");
const toNum = (v) => {
  if (v === null || v === undefined || String(v).trim() === "") return null;
  const n = Number(v);
  return Number.isFinite(n) && n >= 0 ? n : null;
};

function parseArr(v) {
  if (Array.isArray(v)) return v;
  try {
    const parsed = JSON.parse(v || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function stripHtmlPreserveLines(v) {
  return sanitize(
    String(v || "").replace(/<\/(?:p|li|div|h[1-6]|tr)>|<br\s*\/?>/gi, "\n"),
    { allowedTags: [], allowedAttributes: {} }
  )
    .replaceAll("&amp;", "&")
    .replaceAll("&nbsp;", " ")
    .replaceAll("&#8220;", "“")
    .replaceAll("&#8221;", "”")
    .replaceAll("&#8211;", "–")
    .replaceAll("&#39;", "'")
    .replaceAll("&quot;", '"')
    .replace(/[ \t]+/g, " ")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function safeCdn(v) {
  if (typeof v !== "string") return null;
  try {
    const u = new URL(v.trim());
    return u.origin === "https://cdn.zochil.shop" ? u.href : null;
  } catch {
    return null;
  }
}

async function fetchWithRetry(url, retries = 3) {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(25000) });
      if (!res.ok) throw new Error(`${res.status} for ${url}`);
      return res;
    } catch (err) {
      if (i === retries - 1) throw err;
      await new Promise((r) => setTimeout(r, 400 * (i + 1)));
    }
  }
}

async function fetchJson(url) {
  const res = await fetchWithRetry(url);
  return res.json();
}

async function fetchNextData(pagePath) {
  const html = await (await fetchWithRetry(`https://${DOMAIN}${pagePath}`)).text();
  const match = html.match(/<script id="__NEXT_DATA__" type="application\/json">([\s\S]*?)<\/script>/);
  if (!match) return null;
  return JSON.parse(match[1]);
}

async function batch(items, concurrency, fn) {
  const out = [];
  for (let i = 0; i < items.length; i += concurrency) {
    out.push(...(await Promise.all(items.slice(i, i + concurrency).map(fn))));
  }
  return out;
}

function slugify(name, id) {
  const ascii = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return ascii ? `${ascii}-${id}` : `product-${id}`;
}

function extractSize(name, shortDesc, desc) {
  const source = `${name} ${shortDesc || ""} ${desc.slice(0, 220)}`;
  const match = source.match(/\b(\d+(?:[.,]\d+)?\s*(?:ml|мл|g|gr|гр|г|ш|ширхэг|pcs|ea|set|сет))\b/i);
  return match ? match[1].replace(/\s+/g, "") : null;
}

function mapCategory(cat) {
  return {
    id: Number(cat.id),
    name: clean(cat.name),
    parentId: cat.parent_id ? Number(cat.parent_id) : null,
    image: safeCdn(cat.image || cat.icon) || null,
    isFeatured: Boolean(cat.is_featured),
    children: Array.isArray(cat.children) ? cat.children.map(mapCategory) : [],
  };
}

function buildCategoryParentMap(categories) {
  const parentById = new Map();
  const nameById = new Map();
  for (const root of categories) {
    parentById.set(root.id, root.id);
    nameById.set(root.id, root.name);
    for (const child of root.children || []) {
      parentById.set(child.id, root.id);
      nameById.set(child.id, child.name);
    }
  }
  return { parentById, nameById };
}

async function downloadLocalAsset(url, destPath) {
  try {
    const res = await fetchWithRetry(url, 2);
    const buf = Buffer.from(await res.arrayBuffer());
    await writeFile(destPath, buf);
    return true;
  } catch {
    return false;
  }
}

async function main() {
  console.log("Importing official Golden Beauty Store (goldenbeauty.mn) catalog...");
  await mkdir("src/data", { recursive: true });
  await mkdir("public/images", { recursive: true });

  const [homeNd, brandsNd, postsNd] = await Promise.all([
    fetchNextData("/"),
    fetchNextData("/brands"),
    fetchNextData("/posts"),
  ]);

  const rawShop = homeNd?.props?.pageProps?.shop || {};
  const rawCategories = (homeNd?.props?.pageProps?.categories || []).map(mapCategory);
  const bestsellerIds = (homeNd?.props?.pageProps?.bestsellerIds || []).map((id) => Number(id));
  const rawBanners = homeNd?.props?.initialReduxState?.core?.banners || [];
  const rawBrands = brandsNd?.props?.pageProps?.brandList || [];
  const rawPosts = postsNd?.props?.pageProps?.posts || [];

  const { parentById, nameById } = buildCategoryParentMap(rawCategories);

  // Download official Golden Beauty logo locally
  let localLogo = safeCdn(rawShop.logo) || "/images/goldenbeauty-logo.jpg";
  if (safeCdn(rawShop.logo)) {
    const ok = await downloadLocalAsset(
      rawShop.logo,
      path.join("public", "images", "goldenbeauty-logo.jpg")
    );
    if (ok) localLogo = "/images/goldenbeauty-logo.jpg";
  }

  // Fetch all enabled products across pages
  const first = await fetchJson(`${API}/products/by-shop/${SHOP_ID}?page=1&limit=50`);
  const total = Number(first.total || first.data?.length || 0);
  const totalPages = Math.max(1, Math.ceil(total / 50));
  console.log(`Found ${total} products across ${totalPages} pages.`);

  const restPages = await batch(
    Array.from({ length: totalPages - 1 }, (_, i) => i + 2),
    3,
    (p) => fetchJson(`${API}/products/by-shop/${SHOP_ID}?page=${p}&limit=50`)
  );

  const listings = [first, ...restPages].flatMap((r) => r.data || []);
  const uniqueListings = [
    ...new Map(
      listings
        .filter((row) => row.status === "enabled" && Number(row.shop_id) === SHOP_ID)
        .map((row) => [Number(row.id), row])
    ).values(),
  ];

  console.log(`Fetching full detail records for ${uniqueListings.length} products...`);
  const details = await batch(uniqueListings, 8, async (row) => {
    try {
      const res = await fetchJson(`${API}/products/by-shop-and-id/${SHOP_ID}/${row.id}`);
      return res?.data || row;
    } catch {
      return row;
    }
  });

  const brandById = new Map(
    rawBrands.map((b) => [
      Number(b.id),
      {
        id: Number(b.id),
        name: clean(b.name),
        slug: clean(b.name)
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, ""),
        logo: safeCdn(b.image || b.logo) || null,
      },
    ])
  );

  // Newest 12 products by created_at
  const newestIds = new Set(
    [...details]
      .sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
      .slice(0, 12)
      .map((p) => Number(p.id))
  );

  const products = details.map((record) => {
    const rawImages = [
      ...parseArr(record.images).map((img) => safeCdn(img?.url ?? img)),
      safeCdn(record.image),
    ].filter(Boolean);
    const images = [...new Set(rawImages)];

    const id = Number(record.id);
    const name = clean(record.name);
    const fullDescription = stripHtmlPreserveLines(record.description);
    const shortDescription = stripHtmlPreserveLines(record.short_description);

    const price = toNum(record.price) ?? 0;
    const rawSalePrice = toNum(record.sale_price);
    const salePrice =
      rawSalePrice !== null && rawSalePrice > 0 && rawSalePrice < price ? rawSalePrice : null;
    const discountPercent =
      salePrice !== null && price > 0 ? Math.round(((price - salePrice) / price) * 100) : null;

    const categoryId = Number(record.category_id) || 0;
    const categoryIds = [
      ...new Set(
        [categoryId, ...parseArr(record.category_ids)]
          .map(Number)
          .filter((n) => Number.isInteger(n) && n > 0)
      ),
    ];

    const rootCategoryIds = [
      ...new Set(categoryIds.map((cid) => parentById.get(cid)).filter(Boolean)),
    ];
    const primaryRootCategoryId = rootCategoryIds[0] || parentById.get(categoryId) || 0;
    const categoryName = nameById.get(categoryId) || nameById.get(primaryRootCategoryId) || "Гоо сайхан";

    const brandId = Number(record.brand_id) || Number(record.brand?.id) || 0;
    const matchedBrand = brandById.get(brandId);
    const brandName =
      matchedBrand?.name || clean(record.brand?.name) || "Golden Beauty";
    const brandSlug =
      matchedBrand?.slug ||
      brandName
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") ||
      "golden-beauty";

    const options = parseArr(record.all_options)
      .map((opt) => ({
        name: clean(opt?.name || opt?.title || "Сонголт"),
        values: Array.isArray(opt?.values)
          ? opt.values.map((v) => clean(typeof v === "string" ? v : v?.name || v?.value || "")).filter(Boolean)
          : [],
      }))
      .filter((o) => o.values.length > 0);

    const bestsellerRank = bestsellerIds.indexOf(id);
    const isSet =
      rootCategoryIds.includes(354699) || /сет|ком|set/i.test(name);

    return {
      id,
      slug: slugify(name, id),
      name,
      sku: clean(record.sku) || `GB-${id}`,
      brandId,
      brandSlug,
      brandName,
      categoryId,
      categoryIds,
      rootCategoryId: primaryRootCategoryId,
      rootCategoryIds,
      categoryName,
      price,
      salePrice,
      discountPercent,
      currency: "MNT",
      size: extractSize(name, shortDescription, fullDescription),
      images,
      shortDescription:
        shortDescription ||
        fullDescription.split("\n")[0]?.slice(0, 180) ||
        `${brandName} — ${name}`,
      description: fullDescription || shortDescription,
      options,
      isFeatured: Boolean(record.featured),
      isBestseller: bestsellerRank !== -1,
      bestsellerRank: bestsellerRank === -1 ? null : bestsellerRank + 1,
      isNewArrival: newestIds.has(id),
      isOnSale: salePrice !== null,
      isSet,
      createdAt: clean(record.created_at),
      updatedAt: clean(record.updated_at),
    };
  });

  // Sort: newest/bestseller/sale items cleanly prioritized
  products.sort((a, b) => {
    if (a.bestsellerRank && b.bestsellerRank) return a.bestsellerRank - b.bestsellerRank;
    if (a.bestsellerRank) return -1;
    if (b.bestsellerRank) return 1;
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const brandMetaNotes = {
    "bom-cosmetics": "Peptide 24K Gold, Snail Mucin, Hyaluronic Acid болон Glow Cushion-оор алдартай Солонгосын тэргүүлэх брэнд.",
    "2an": "Сөүлийн орчин үеийн тренд нүүр будалт, гялалзсан өнгөний сонголт бүхий K-Beauty брэнд.",
    dearglam: "Арьсыг эрүүл гэрэлтүүлэх, эрчимтэй чийгшүүлэх Glowy арьс арчилгааны цувралууд.",
    tovegan: "100% ургамлын гаралтай, эмзэг арьсанд ээлтэй Солонгосын цэвэр веган гоо сайхан.",
    rire: "Коллаген өргөгч гуаша, хар батга болон нүхжилт цэвэрлэгчээрээ танигдсан K-Beauty брэнд.",
    gentlemask: "Арьсыг зөөлөн тайвшруулах өдөр тутмын цэвэрлэгээ ба маск арчилгаа.",
    louisviel: "Арьсны уян хатан чанар, тэжээл нөхөх дээд зэрэглэлийн арьс арчилгаа.",
    "reve-lodeur": "Тансаг үнэрт бие арчилгаа болон өдөр тутмын анхилам бүтээгдэхүүнүүд.",
  };

  const brands = [...brandById.values()]
    .map((b) => {
      const bp = products.filter((p) => p.brandSlug === b.slug);
      return {
        id: b.id,
        slug: b.slug,
        name: b.name,
        logo: b.logo,
        description:
          brandMetaNotes[b.slug] ||
          `${b.name} — БНСУ-аас албан ёсны эрхтэйгээр импортолж буй баталгаатай гоо сайхны брэнд.`,
        productCount: bp.length,
        previewImage: bp[0]?.images[0] || b.logo || null,
      };
    })
    .sort((a, b) => b.productCount - a.productCount);

  const banners = rawBanners
    .map((b) => ({
      id: Number(b.id),
      title: clean(b.title),
      image: safeCdn(b.image),
      url: clean(b.url) || "/shop",
    }))
    .filter((b) => Boolean(b.image));

  const posts = rawPosts.map((p) => ({
    id: Number(p.id),
    title: clean(p.title),
    excerpt: stripHtmlPreserveLines(p.short_description || p.description || "").slice(0, 220),
    content: stripHtmlPreserveLines(p.description || p.content || p.short_description || ""),
    image: safeCdn(p.image || p.thumbnail) || null,
    createdAt: clean(p.created_at),
  }));

  const catalog = {
    importedAt: new Date().toISOString(),
    sourceDomain: DOMAIN,
    sourceShopId: SHOP_ID,
    shop: {
      name: clean(rawShop.name) || "Golden beauty store",
      taglineMn: "БНСУ-д үйлдвэрлэгдсэн олон улсын чанарын сертификаттай гоо сайхны албан ёсны дэлгүүр",
      sloganEn: "Seoul Luxury, Curated in Gold.",
      logo: localLogo,
      remoteLogo: safeCdn(rawShop.logo),
      favicon: safeCdn(rawShop.favicon),
      description: clean(rawShop.description),
      phone: clean(rawShop.phone) || "80114014",
      email: clean(rawShop.email) || "Nancy.bja4@gmail.com",
      address:
        clean(rawShop.address) ||
        "25 эмийн сангийн хойд талд GEM MALL 2-давхарт 211 тоот",
      facebookUrl: "https://www.facebook.com/Goldenshop.mn",
      instagramUrl: "https://www.instagram.com/goldenbeauty.mn",
      deliveryPolicy: stripHtmlPreserveLines(rawShop.delivery_rule) || "Хүргэлтийн хөлс: 6,000₮",
      paymentPolicy:
        stripHtmlPreserveLines(rawShop.payment_rule) ||
        "100% төлбөр баталгаажсанаас хойш 24–48 цагийн дотор хүргэгдэнэ.",
      termsOfService: stripHtmlPreserveLines(rawShop.terms_of_service),
      deliveryFeeMnt: 6000,
      estimatedDeliveryHours: "24–48 цаг",
      hasQpayReference: Boolean(rawShop.has_qpay),
    },
    categories: rawCategories,
    brands,
    banners,
    posts,
    bestsellerIds,
    products,
  };

  await writeFile("src/data/catalog.json", JSON.stringify(catalog, null, 2), "utf8");
  console.log(
    `Imported ${products.length} products, ${brands.length} brands, ${rawCategories.length} root categories, ${banners.length} banners, ${posts.length} posts into src/data/catalog.json`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
