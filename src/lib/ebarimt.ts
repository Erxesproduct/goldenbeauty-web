import type { EbarimtReceiptPreview, EbarimtType } from "@/lib/types";

export interface EbarimtEnvStatus {
  configured: boolean;
  mode: "live" | "architecture_preview";
  requiredEnvVars: string[];
  missingEnvVars: string[];
  erxesAdminPath: string;
}

const REQUIRED_EBARIMT_VARS = [
  "EBARIMT_POSAPI_URL",
  "EBARIMT_MERCHANT_TIN",
  "EBARIMT_BRANCH_NO",
  "EBARIMT_DISTRICT_CODE",
] as const;

export function getEbarimtRuntimeStatus(): EbarimtEnvStatus {
  const missingEnvVars = REQUIRED_EBARIMT_VARS.filter((key) => !process.env[key]?.trim());
  const configured = missingEnvVars.length === 0;
  return {
    configured,
    mode: configured ? "live" : "architecture_preview",
    requiredEnvVars: [...REQUIRED_EBARIMT_VARS],
    missingEnvVars,
    erxesAdminPath: "Settings → Integrations → eBarimt (PosAPI)",
  };
}

export interface IssueEbarimtInput {
  orderNumber: string;
  type: EbarimtType;
  companyRegister?: string;
  companyName?: string;
  totalAmountMnt: number;
  items: Array<{
    name: string;
    sku: string;
    quantity: number;
    unitPrice: number;
  }>;
}

export function validateCompanyRegister(reg: string): boolean {
  return /^\d{7}$/.test(reg.trim());
}

export async function issueEbarimtReceipt(
  input: IssueEbarimtInput
): Promise<EbarimtReceiptPreview> {
  const status = getEbarimtRuntimeStatus();
  const totalAmountMnt = Math.round(input.totalAmountMnt);
  const vatAmountMnt = Math.round(totalAmountMnt / 11);
  const issuedAt = new Date().toISOString();

  if (input.type === "organization" && !validateCompanyRegister(input.companyRegister || "")) {
    throw new Error("Байгууллагын регистрийн дугаар 7 оронтой тоо байх ёстой.");
  }

  if (status.configured) {
    const posApiUrl = process.env.EBARIMT_POSAPI_URL!.trim().replace(/\/$/, "");
    const merchantTin = process.env.EBARIMT_MERCHANT_TIN!.trim();
    const branchNo = process.env.EBARIMT_BRANCH_NO!.trim();
    const districtCode = process.env.EBARIMT_DISTRICT_CODE!.trim();

    const posPayload = {
      branchNo,
      totalAmount: totalAmountMnt,
      totalVAT: vatAmountMnt,
      totalCityTax: 0,
      districtCode,
      merchantTin,
      posNo: "001",
      type: input.type === "organization" ? "B2B_RECEIPT" : "B2C_RECEIPT",
      customerTin: input.type === "organization" ? input.companyRegister?.trim() : undefined,
      receipts: [
        {
          totalAmount: totalAmountMnt,
          totalVAT: vatAmountMnt,
          totalCityTax: 0,
          taxType: "VAT_ABLE",
          merchantTin,
          items: input.items.map((item) => ({
            name: item.name,
            barCode: item.sku,
            barCodeType: "UNDEFINED",
            classificationCode: "3304990",
            measureUnit: "ш",
            qty: item.quantity,
            unitPrice: item.unitPrice,
            totalVAT: Math.round((item.unitPrice * item.quantity) / 11),
            totalCityTax: 0,
            totalAmount: item.unitPrice * item.quantity,
          })),
        },
      ],
      payments: [
        {
          code: "PAYMENT_CARD",
          status: "PAID",
          paidAmount: totalAmountMnt,
        },
      ],
    };

    const res = await fetch(`${posApiUrl}/rest/receipt`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(posPayload),
      signal: AbortSignal.timeout(15000),
    });

    if (!res.ok) {
      throw new Error(`PosAPI receipt issuance failed (${res.status})`);
    }

    const data = (await res.json()) as {
      id?: string;
      lottery?: string;
      qrData?: string;
    };

    return {
      receiptId: data.id || `EB-${input.orderNumber}`,
      mode: "live",
      type: input.type,
      companyRegister: input.type === "organization" ? input.companyRegister?.trim() : undefined,
      companyName: input.type === "organization" ? input.companyName?.trim() : undefined,
      ddtd: data.id || `DDTD-${input.orderNumber}`,
      lotteryNumber: input.type === "individual" ? data.lottery || null : null,
      qrData: data.qrData || "",
      totalAmountMnt,
      vatAmountMnt,
      issuedAt,
      status: "issued",
    };
  }

  const numericSuffix = input.orderNumber.replace(/\D/g, "").padEnd(10, "0").slice(0, 10);
  const ddtd = `PREVIEW-DDTD-${numericSuffix}`;

  return {
    receiptId: `EBARIMT-ARCH-${input.orderNumber}`,
    mode: "architecture_preview",
    type: input.type,
    companyRegister: input.type === "organization" ? input.companyRegister?.trim() : undefined,
    companyName: input.type === "organization" ? input.companyName?.trim() : undefined,
    ddtd,
    lotteryNumber: null,
    qrData: `EBARIMT|MODE:ARCHITECTURE_PREVIEW|ORDER:${input.orderNumber}|TYPE:${input.type}|TOTAL:${totalAmountMnt}`,
    totalAmountMnt,
    vatAmountMnt,
    issuedAt,
    status: "pending_posapi_config",
  };
}
