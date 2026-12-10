import type { QPayInvoicePreview } from "@/lib/types";

export interface QPayEnvStatus {
  configured: boolean;
  mode: "live" | "architecture_preview";
  requiredEnvVars: string[];
  missingEnvVars: string[];
  erxesAdminPath: string;
}

const REQUIRED_QPAY_VARS = [
  "QPAY_USERNAME",
  "QPAY_PASSWORD",
  "QPAY_INVOICE_CODE",
  "QPAY_CALLBACK_URL",
] as const;

export function getQPayRuntimeStatus(): QPayEnvStatus {
  const missingEnvVars = REQUIRED_QPAY_VARS.filter((key) => !process.env[key]?.trim());
  const configured = missingEnvVars.length === 0;
  return {
    configured,
    mode: configured ? "live" : "architecture_preview",
    requiredEnvVars: [...REQUIRED_QPAY_VARS],
    missingEnvVars,
    erxesAdminPath: "Settings → Payments → QPay",
  };
}

export interface CreateQPayInvoiceInput {
  orderNumber: string;
  amountMnt: number;
  description: string;
  customerPhone: string;
}

const STANDARD_MONGOLIAN_BANKS = [
  { name: "Khan Bank", description: "Хаан Банк", scheme: "khanbank://q?qPay_QRcode=" },
  { name: "Golomt Bank", description: "Голомт Банк", scheme: "golomtbank://q?qPay_QRcode=" },
  { name: "TDB Online", description: "ХХБ", scheme: "tdbwallet://q?qPay_QRcode=" },
  { name: "State Bank", description: "Төрийн Банк", scheme: "statebank://q?qPay_QRcode=" },
  { name: "XacBank", description: "ХасБанк", scheme: "xacbank://q?qPay_QRcode=" },
  { name: "SocialPay", description: "SocialPay", scheme: "socialpay-payment://q?qPay_QRcode=" },
  { name: "Most Money", description: "Most Money", scheme: "most://q?qPay_QRcode=" },
  { name: "M Bank", description: "М Банк", scheme: "mbank://q?qPay_QRcode=" },
];

export async function createQPayInvoice(
  input: CreateQPayInvoiceInput
): Promise<QPayInvoicePreview> {
  const status = getQPayRuntimeStatus();
  const baseUrl = (process.env.QPAY_BASE_URL || "https://merchant.qpay.mn/v2").replace(/\/$/, "");
  const createdAt = new Date().toISOString();

  if (status.configured) {
    const username = process.env.QPAY_USERNAME!.trim();
    const password = process.env.QPAY_PASSWORD!.trim();
    const invoiceCode = process.env.QPAY_INVOICE_CODE!.trim();
    const callbackUrl = process.env.QPAY_CALLBACK_URL!.trim();

    const authHeader = `Basic ${Buffer.from(`${username}:${password}`).toString("base64")}`;
    const tokenRes = await fetch(`${baseUrl}/auth/token`, {
      method: "POST",
      headers: { Authorization: authHeader },
      signal: AbortSignal.timeout(15000),
    });

    if (!tokenRes.ok) {
      throw new Error(`QPay authentication failed (${tokenRes.status})`);
    }

    const tokenJson = (await tokenRes.json()) as { access_token?: string };
    if (!tokenJson.access_token) {
      throw new Error("QPay access token missing in response");
    }

    const invoiceRes = await fetch(`${baseUrl}/invoice`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${tokenJson.access_token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        invoice_code: invoiceCode,
        sender_invoice_no: input.orderNumber,
        invoice_receiver_code: input.customerPhone || "guest",
        invoice_description: input.description,
        amount: Math.round(input.amountMnt),
        callback_url: `${callbackUrl}?order=${encodeURIComponent(input.orderNumber)}`,
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!invoiceRes.ok) {
      throw new Error(`QPay invoice creation failed (${invoiceRes.status})`);
    }

    const data = (await invoiceRes.json()) as {
      invoice_id: string;
      qr_text?: string;
      qr_image?: string;
      urls?: Array<{ name?: string; description?: string; link?: string }>;
    };

    return {
      invoiceId: data.invoice_id,
      mode: "live",
      merchantInvoiceCode: invoiceCode,
      amountMnt: Math.round(input.amountMnt),
      qrText: data.qr_text || "",
      qrImageUrl: data.qr_image ? `data:image/png;base64,${data.qr_image}` : null,
      deepLinks: (data.urls || []).map((u) => ({
        name: u.name || "Bank App",
        description: u.description || u.name || "Bank App",
        link: u.link || "#",
      })),
      status: "pending",
      createdAt,
    };
  }

  const invoiceId = `QPAY-ARCH-${input.orderNumber}`;
  const qrPayload = `GOLDENBEAUTY|ORDER:${input.orderNumber}|AMOUNT:${Math.round(input.amountMnt)}MNT|MODE:ARCHITECTURE_PREVIEW`;

  return {
    invoiceId,
    mode: "architecture_preview",
    merchantInvoiceCode: "CONFIGURE_VIA_ENV_QPAY_INVOICE_CODE",
    amountMnt: Math.round(input.amountMnt),
    qrText: qrPayload,
    qrImageUrl: null,
    deepLinks: STANDARD_MONGOLIAN_BANKS.map((bank) => ({
      name: bank.name,
      description: bank.description,
      link: `${bank.scheme}${encodeURIComponent(qrPayload)}`,
    })),
    status: "pending",
    createdAt,
  };
}
