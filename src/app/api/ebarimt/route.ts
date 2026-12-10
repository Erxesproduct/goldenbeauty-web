import { NextResponse } from "next/server";
import {
  getEbarimtRuntimeStatus,
  issueEbarimtReceipt,
  validateCompanyRegister,
} from "@/lib/ebarimt";
import type { EbarimtType } from "@/lib/types";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const register = searchParams.get("register");

  if (register !== null) {
    const valid = validateCompanyRegister(register);
    return NextResponse.json({
      register: register.trim(),
      validFormat: valid,
      runtime: getEbarimtRuntimeStatus(),
      note: valid
        ? "Байгууллагын 7 оронтой РД формат зөв байна."
        : "Байгууллагын регистрийн дугаар 7 оронтой тоо байх ёстой.",
    });
  }

  return NextResponse.json({
    provider: "eBarimt PosAPI 3.0",
    ...getEbarimtRuntimeStatus(),
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      orderNumber?: string;
      type?: EbarimtType;
      companyRegister?: string;
      companyName?: string;
      totalAmountMnt?: number;
      items?: Array<{
        name: string;
        sku: string;
        quantity: number;
        unitPrice: number;
      }>;
    };

    const orderNumber = String(body.orderNumber || "").trim();
    const type: EbarimtType = body.type === "organization" ? "organization" : "individual";
    const totalAmountMnt = Number(body.totalAmountMnt);

    if (!orderNumber || !Number.isFinite(totalAmountMnt) || totalAmountMnt <= 0) {
      return NextResponse.json(
        { error: "И-Баримт үүсгэх мэдээлэл дутуу эсвэл буруу байна." },
        { status: 400 }
      );
    }

    const receipt = await issueEbarimtReceipt({
      orderNumber,
      type,
      companyRegister: body.companyRegister,
      companyName: body.companyName,
      totalAmountMnt,
      items: Array.isArray(body.items) ? body.items : [],
    });

    return NextResponse.json({
      ok: true,
      runtime: getEbarimtRuntimeStatus(),
      receipt,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "eBarimt үүсгэхэд алдаа гарлаа.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
