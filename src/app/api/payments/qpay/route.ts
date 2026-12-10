import { NextResponse } from "next/server";
import { createQPayInvoice, getQPayRuntimeStatus } from "@/lib/qpay";

export async function GET() {
  return NextResponse.json({
    provider: "QPay v2",
    ...getQPayRuntimeStatus(),
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      orderNumber?: string;
      amountMnt?: number;
      description?: string;
      customerPhone?: string;
    };

    const orderNumber = String(body.orderNumber || "").trim();
    const amountMnt = Number(body.amountMnt);

    if (!orderNumber || !Number.isFinite(amountMnt) || amountMnt <= 0) {
      return NextResponse.json(
        { error: "Захиалгын дугаар болон төлбөрийн дүн буруу байна." },
        { status: 400 }
      );
    }

    const invoice = await createQPayInvoice({
      orderNumber,
      amountMnt,
      description: body.description || `Golden Beauty захиалга #${orderNumber}`,
      customerPhone: String(body.customerPhone || "").trim(),
    });

    return NextResponse.json({
      ok: true,
      runtime: getQPayRuntimeStatus(),
      invoice,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "QPay нэхэмжлэх үүсгэхэд алдаа гарлаа.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
