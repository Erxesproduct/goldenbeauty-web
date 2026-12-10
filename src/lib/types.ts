export interface CategoryNode {
  id: number;
  name: string;
  parentId: number | null;
  image: string | null;
  isFeatured: boolean;
  children: CategoryNode[];
}

export interface BrandRecord {
  id: number;
  slug: string;
  name: string;
  logo: string | null;
  description: string;
  productCount: number;
  previewImage: string | null;
}

export interface ProductOption {
  name: string;
  values: string[];
}

export interface ProductRecord {
  id: number;
  slug: string;
  name: string;
  sku: string;
  brandId: number;
  brandSlug: string;
  brandName: string;
  categoryId: number;
  categoryIds: number[];
  rootCategoryId: number;
  rootCategoryIds: number[];
  categoryName: string;
  price: number;
  salePrice: number | null;
  discountPercent: number | null;
  currency: "MNT";
  size: string | null;
  images: string[];
  shortDescription: string;
  description: string;
  options: ProductOption[];
  isFeatured: boolean;
  isBestseller: boolean;
  bestsellerRank: number | null;
  isNewArrival: boolean;
  isOnSale: boolean;
  isSet: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface BannerItem {
  id: number;
  title: string;
  image: string;
  url: string;
}

export interface StorePost {
  id: number;
  title: string;
  excerpt: string;
  content: string;
  image: string | null;
  createdAt: string;
}

export interface ShopProfile {
  name: string;
  taglineMn: string;
  sloganEn: string;
  logo: string;
  remoteLogo: string | null;
  favicon: string | null;
  description: string;
  phone: string;
  email: string;
  address: string;
  facebookUrl: string;
  instagramUrl: string;
  deliveryPolicy: string;
  paymentPolicy: string;
  termsOfService: string;
  deliveryFeeMnt: number;
  estimatedDeliveryHours: string;
  hasQpayReference: boolean;
}

export interface CatalogData {
  importedAt: string;
  sourceDomain: string;
  sourceShopId: number;
  shop: ShopProfile;
  categories: CategoryNode[];
  brands: BrandRecord[];
  banners: BannerItem[];
  posts: StorePost[];
  bestsellerIds: number[];
  products: ProductRecord[];
}

export interface CartItem {
  productId: number;
  quantity: number;
  selectedOption?: string;
}

export type OrderStatusCode =
  | "pending_payment"
  | "payment_verified"
  | "preparing"
  | "out_for_delivery"
  | "delivered"
  | "cancelled";

export type DeliveryZoneCode =
  | "ub_standard"
  | "countryside_cargo"
  | "gem_mall_pickup";

export type EbarimtType = "individual" | "organization";

export type PaymentMethodCode = "qpay" | "bank_transfer";

export interface CustomerProfile {
  fullName: string;
  phone: string;
  email: string;
  city: string;
  district: string;
  addressLine: string;
  notes?: string;
}

export interface QPayInvoicePreview {
  invoiceId: string;
  mode: "live" | "architecture_preview";
  merchantInvoiceCode: string;
  amountMnt: number;
  qrText: string;
  qrImageUrl?: string | null;
  deepLinks: Array<{
    name: string;
    description: string;
    link: string;
  }>;
  status: "pending" | "paid" | "expired";
  createdAt: string;
}

export interface EbarimtReceiptPreview {
  receiptId: string;
  mode: "live" | "architecture_preview";
  type: EbarimtType;
  companyRegister?: string;
  companyName?: string;
  ddtd: string;
  lotteryNumber: string | null;
  qrData: string;
  totalAmountMnt: number;
  vatAmountMnt: number;
  issuedAt: string;
  status: "issued" | "pending_posapi_config";
}

export interface StoredOrder {
  orderNumber: string;
  createdAt: string;
  updatedAt: string;
  status: OrderStatusCode;
  statusHistory: Array<{
    status: OrderStatusCode;
    timestamp: string;
    note: string;
  }>;
  items: Array<{
    productId: number;
    name: string;
    brandName: string;
    image: string | null;
    selectedOption?: string;
    unitPrice: number;
    quantity: number;
    lineTotal: number;
  }>;
  subtotalMnt: number;
  deliveryZone: DeliveryZoneCode;
  deliveryFeeMnt: number;
  totalMnt: number;
  paymentMethod: PaymentMethodCode;
  paymentStatus: "unpaid" | "paid";
  qpayInvoice?: QPayInvoicePreview;
  ebarimt: EbarimtReceiptPreview;
  customer: CustomerProfile;
  deliveryProvider: string;
  estimatedDelivery: string;
}
