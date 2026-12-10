import { NextResponse } from "next/server";
import { getQPayRuntimeStatus } from "@/lib/qpay";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const orderNumber = searchParams.get("order") || searchParams.get("qpay_payment_id");
  const expectedSecret = process.env.QPAY_WEBHOOK_SECRET?.trim();
  const providedSecret =
    request.headers.get("x-qpay-webhook-secret") || searchParams.get("secret");

  if (expectedSecret && providedSecret !== expectedSecret) {
    return NextResponse.json({ error: "Unauthorized callback" }, { status: 401 });
  }

  return NextResponse.json({
    received: true,
    orderNumber: orderNumber || null,
    runtime: getQPayRuntimeStatus(),
  });
}

export async function POST(request: Request) {
  const expectedSecret = process.env.QPAY_WEBHOOK_SECRET?.trim();
  const providedSecret = request.headers.get("x-qpay-webhook-secret");

  if (expectedSecret && providedSecret !== expectedSecret) {
    return NextResponse.json({ error: "Unauthorized callback" }, { status: 401 });
  }

  let payload: Record<string, unknown> = {};
  try {
    payload = (await request.json()) as Record<string, unknown>;
  } catch {
    payload = {};
  }

  return NextResponse.json({
    received: true,
    paymentId: payload.payment_id ?? null,
    runtime: getQPayRuntimeStatus(),
  });
}
