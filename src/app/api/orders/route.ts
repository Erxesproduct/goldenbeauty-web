import { NextResponse } from "next/server";
import { getEffectivePrice, getProductById } from "@/lib/catalog";
import { getEbarimtRuntimeStatus, issueEbarimtReceipt } from "@/lib/ebarimt";
import { generateOrderNumber, getDeliveryZone } from "@/lib/order-config";
import { createQPayInvoice, getQPayRuntimeStatus } from "@/lib/qpay";
import type {
  CustomerProfile,
  DeliveryZoneCode,
  EbarimtType,
  PaymentMethodCode,
  StoredOrder,
} from "@/lib/types";

interface CreateOrderBody {
  items?: Array<{ productId: number; quantity: number; selectedOption?: string }>;
  deliveryZone?: DeliveryZoneCode;
  paymentMethod?: PaymentMethodCode;
  ebarimtType?: EbarimtType;
  companyRegister?: string;
  companyName?: string;
  customer?: Partial<CustomerProfile>;
}

export async function GET() {
  return NextResponse.json({
    service: "Golden Beauty Store Orders API",
    qpay: getQPayRuntimeStatus(),
    ebarimt: getEbarimtRuntimeStatus(),
    defaultDeliveryFeeMnt: 6000,
    estimatedDelivery: "24–48 цаг",
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as CreateOrderBody;
    const rawItems = Array.isArray(body.items) ? body.items : [];

    if (rawItems.length === 0) {
      return NextResponse.json(
        { error: "Таны сагс хоосон байна. Бүтээгдэхүүн сонгоно уу." },
        { status: 400 }
      );
    }

    const fullName = String(body.customer?.fullName || "").trim();
    const phone = String(body.customer?.phone || "").trim();
    const email = String(body.customer?.email || "").trim();
    const city = String(body.customer?.city || "Улаанбаатар").trim();
    const district = String(body.customer?.district || "").trim();
    const addressLine = String(body.customer?.addressLine || "").trim();
    const notes = String(body.customer?.notes || "").trim();

    if (!fullName || !phone) {
      return NextResponse.json(
        { error: "Хүлээн авагчийн нэр болон утасны дугаарыг оруулна уу." },
        { status: 400 }
      );
    }

    const deliveryZoneCode: DeliveryZoneCode =
      body.deliveryZone === "countryside_cargo" || body.deliveryZone === "gem_mall_pickup"
        ? body.deliveryZone
        : "ub_standard";

    if (deliveryZoneCode !== "gem_mall_pickup" && !addressLine) {
      return NextResponse.json(
        { error: "Хүргэлтийн хаягаа дэлгэрэнгүй оруулна уу." },
        { status: 400 }
      );
    }

    const lineItems: StoredOrder["items"] = [];
    for (const entry of rawItems) {
      const product = getProductById(Number(entry.productId));
      const qty = Math.max(1, Math.min(20, Math.round(Number(entry.quantity) || 1)));
      if (!product) {
        return NextResponse.json(
          { error: `Бүтээгдэхүүн олдсонгүй (ID: ${entry.productId}).` },
          { status: 400 }
        );
      }
      const unitPrice = getEffectivePrice(product);
      lineItems.push({
        productId: product.id,
        name: product.name,
        brandName: product.brandName,
        image: product.images[0] || null,
        selectedOption: entry.selectedOption ? String(entry.selectedOption) : undefined,
        unitPrice,
        quantity: qty,
        lineTotal: unitPrice * qty,
      });
    }

    const subtotalMnt = lineItems.reduce((sum, item) => sum + item.lineTotal, 0);
    const zone = getDeliveryZone(deliveryZoneCode);
    const deliveryFeeMnt = zone.feeMnt;
    const totalMnt = subtotalMnt + deliveryFeeMnt;
    const orderNumber = generateOrderNumber();
    const paymentMethod: PaymentMethodCode =
      body.paymentMethod === "bank_transfer" ? "bank_transfer" : "qpay";
    const ebarimtType: EbarimtType =
      body.ebarimtType === "organization" ? "organization" : "individual";

    const [qpayInvoice, ebarimt] = await Promise.all([
      paymentMethod === "qpay"
        ? createQPayInvoice({
            orderNumber,
            amountMnt: totalMnt,
            description: `Golden Beauty захиалга #${orderNumber}`,
            customerPhone: phone,
          })
        : Promise.resolve(undefined),
      issueEbarimtReceipt({
        orderNumber,
        type: ebarimtType,
        companyRegister: body.companyRegister,
        companyName: body.companyName,
        totalAmountMnt: totalMnt,
        items: lineItems.map((item) => ({
          name: item.name,
          sku: `GB-${item.productId}`,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
        })),
      }),
    ]);

    const now = new Date().toISOString();
    const order: StoredOrder = {
      orderNumber,
      createdAt: now,
      updatedAt: now,
      status: "pending_payment",
      statusHistory: [
        {
          status: "pending_payment",
          timestamp: now,
          note: "Захиалга бүртгэгдэж, 100% төлбөр баталгаажихыг хүлээж байна.",
        },
      ],
      items: lineItems,
      subtotalMnt,
      deliveryZone: deliveryZoneCode,
      deliveryFeeMnt,
      totalMnt,
      paymentMethod,
      paymentStatus: "unpaid",
      qpayInvoice,
      ebarimt,
      customer: {
        fullName,
        phone,
        email,
        city,
        district: district || zone.districts[0],
        addressLine:
          deliveryZoneCode === "gem_mall_pickup"
            ? "25 эмийн сангийн хойд талд GEM MALL 2-давхарт 211 тоот"
            : addressLine,
        notes: notes || undefined,
      },
      deliveryProvider: zone.provider,
      estimatedDelivery: zone.estimatedTimeMn,
    };

    return NextResponse.json({ ok: true, order }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Захиалга үүсгэхэд алдаа гарлаа.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
