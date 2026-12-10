import type { DeliveryZoneCode, OrderStatusCode } from "@/lib/types";

export interface DeliveryZoneConfig {
  code: DeliveryZoneCode;
  nameMn: string;
  nameEn: string;
  provider: string;
  feeMnt: number;
  estimatedTimeMn: string;
  coverageMn: string;
  districts: string[];
}

/**
 * Delivery configuration aligned directly with official goldenbeauty.mn policy:
 * - Delivery fee: 6,000₮
 * - 100% payment verified -> delivery within 24–48 hours
 * - Official store pickup: GEM MALL 2F #211 (North of 25th Pharmacy), 0₮
 */
export const DELIVERY_ZONES: DeliveryZoneConfig[] = [
  {
    code: "ub_standard",
    nameMn: "Улаанбаатар хотын хүргэлт",
    nameEn: "Ulaanbaatar Standard Delivery",
    provider: "Golden Beauty Delivery",
    feeMnt: 6000,
    estimatedTimeMn: "100% төлбөр баталгаажсанаас хойш 24–48 цагт",
    coverageMn: "Улаанбаатар хотын бүх дүүрэгт нэгдсэн 6,000₮ тарифаар хүргэнэ.",
    districts: [
      "Баянгол дүүрэг",
      "Сүхбаатар дүүрэг",
      "Чингэлтэй дүүрэг",
      "Баянзүрх дүүрэг",
      "Хан-Уул дүүрэг",
      "Сонгинохайрхан дүүрэг",
      "Налайх дүүрэг",
    ],
  },
  {
    code: "countryside_cargo",
    nameMn: "Орон нутгийн унаанд хүргэж өгөх",
    nameEn: "Countryside Intercity Dispatch",
    provider: "Орон нутгийн унаа / шуудан",
    feeMnt: 6000,
    estimatedTimeMn: "Төлбөр баталгаажсанаас хойш 24–48 цагт унаанд тавьж өгнө",
    coverageMn: "Орон нутгийн унаанд хүлээлгэн өгөх хүргэлт 6,000₮ (тээврийн хөлсийг хүлээн авагч хариуцна).",
    districts: [
      "Дархан-Уул",
      "Орхон (Эрдэнэт)",
      "Өмнөговь",
      "Дорнод",
      "Хөвсгөл",
      "Өвөрхангай",
      "Бусад аймаг",
    ],
  },
  {
    code: "gem_mall_pickup",
    nameMn: "GEM MALL дэлгүүрээс өөрөө авах",
    nameEn: "GEM Mall 2F #211 Store Pickup",
    provider: "Golden Beauty Store",
    feeMnt: 0,
    estimatedTimeMn: "Захиалга баталгаажсанаас хойш ажлын цагаар",
    coverageMn: "25 эмийн сангийн хойд талд GEM MALL 2-давхарт 211 тоот.",
    districts: ["GEM MALL 2-давхар, 211 тоот"],
  },
];

export interface OrderStatusMeta {
  code: OrderStatusCode;
  stepIndex: number;
  labelMn: string;
  labelEn: string;
  descriptionMn: string;
}

export const ORDER_STATUS_FLOW: OrderStatusMeta[] = [
  {
    code: "pending_payment",
    stepIndex: 1,
    labelMn: "Төлбөр хүлээгдэж буй",
    labelEn: "Pending Payment",
    descriptionMn: "Захиалга бүртгэгдсэн бөгөөд 100% төлбөр баталгаажихыг хүлээж байна.",
  },
  {
    code: "payment_verified",
    stepIndex: 2,
    labelMn: "Төлбөр баталгаажсан",
    labelEn: "Payment Verified",
    descriptionMn: "Төлбөр баталгаажиж, захиалга бэлтгэлд шилжлээ.",
  },
  {
    code: "preparing",
    stepIndex: 3,
    labelMn: "Савлагаа бэлтгэж буй",
    labelEn: "Preparing Order",
    descriptionMn: "GEM Mall агуулахаас таны бүтээгдэхүүнийг шалган савлаж байна.",
  },
  {
    code: "out_for_delivery",
    stepIndex: 4,
    labelMn: "Хүргэлтэд гарсан",
    labelEn: "Out for Delivery",
    descriptionMn: "Хүргэлтийн ажилтан таны хаяг руу замд гарлаа (24–48 цагийн дотор).",
  },
  {
    code: "delivered",
    stepIndex: 5,
    labelMn: "Хүргэгдсэн",
    labelEn: "Delivered",
    descriptionMn: "Захиалга хэрэглэгчийн гарт амжилттай хүргэгдлээ.",
  },
  {
    code: "cancelled",
    stepIndex: 0,
    labelMn: "Цуцлагдсан",
    labelEn: "Cancelled",
    descriptionMn: "Захиалга цуцлагдсан байна.",
  },
];

export function getDeliveryZone(code: DeliveryZoneCode): DeliveryZoneConfig {
  return DELIVERY_ZONES.find((z) => z.code === code) ?? DELIVERY_ZONES[0];
}

export function getOrderStatusMeta(code: OrderStatusCode): OrderStatusMeta {
  return ORDER_STATUS_FLOW.find((s) => s.code === code) ?? ORDER_STATUS_FLOW[0];
}

export function generateOrderNumber(): string {
  const now = new Date();
  const ymd = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}`;
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `GB-${ymd}-${rand}`;
}
