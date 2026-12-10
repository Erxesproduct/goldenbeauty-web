import { spawn } from "node:child_process";
import path from "node:path";

const PORT = 3198;
const BASE = `http://127.0.0.1:${PORT}`;

function assert(condition, message) {
  if (!condition) throw new Error(`ASSERTION FAILED: ${message}`);
}

async function waitForServer(timeoutMs = 20000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE}/api/orders`, { signal: AbortSignal.timeout(2000) });
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 350));
  }
  throw new Error("Next.js server did not start within timeout");
}

async function run() {
  const nextCli = path.join(process.cwd(), "node_modules", "next", "dist", "bin", "next");
  const server = spawn(process.execPath, [nextCli, "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: "pipe",
  });

  try {
    await waitForServer();
    console.log("✓ Production server booted on", BASE);

    const routes = [
      { path: "/", mustInclude: ["GLOW LIKE SEOUL.", "GEM MALL", "80114014"] },
      { path: "/shop", mustInclude: ["BOM", "TOVEGAN"] },
      { path: "/brands", mustInclude: ["BOM COSMETICS", "DEARGLAM", "2AN"] },
      { path: "/journal", mustInclude: ["Golden Beauty"] },
      { path: "/about", mustInclude: ["GEM MALL", "80114014"] },
      { path: "/delivery", mustInclude: ["6,000₮", "24–48"] },
      { path: "/cart", mustInclude: ["GOLDEN"] },
      { path: "/wishlist", mustInclude: ["GOLDEN"] },
      { path: "/checkout", mustInclude: ["GOLDEN"] },
      { path: "/orders", mustInclude: ["GOLDEN"] },
      { path: "/account", mustInclude: ["GOLDEN"] },
    ];

    for (const r of routes) {
      const res = await fetch(`${BASE}${r.path}`);
      assert(res.status === 200, `${r.path} returned ${res.status}`);
      const html = await res.text();
      for (const token of r.mustInclude) {
        assert(html.includes(token), `${r.path} missing expected content: "${token}"`);
      }
    }
    console.log(`✓ Verified ${routes.length}/${routes.length} storefront pages (HTTP 200)`);

    // E2E Test Order 1: Individual + UB Delivery (6,000₮) + QPay + eBarimt
    // Product 1003610 (BOM Glow Layer Mesh Cushion): salePrice 67,500₮
    const o1Res = await fetch(`${BASE}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 1003610, quantity: 2 }],
        deliveryZone: "ub_standard",
        paymentMethod: "qpay",
        ebarimtType: "individual",
        customer: {
          fullName: "Тест Худалдан Авагч",
          phone: "80114014",
          email: "test@goldenbeauty.mn",
          district: "Баянгол дүүрэг",
          addressLine: "25-р эмийн сан, GEM Mall орчим",
        },
      }),
    });
    assert(o1Res.status === 201, `Order 1 returned ${o1Res.status}`);
    const { order: o1 } = await o1Res.json();
    assert(o1.subtotalMnt === 135000, `Expected subtotal 135000, got ${o1.subtotalMnt}`);
    assert(o1.deliveryFeeMnt === 6000, `Expected delivery fee 6000, got ${o1.deliveryFeeMnt}`);
    assert(o1.totalMnt === 141000, `Expected total 141000, got ${o1.totalMnt}`);
    assert(o1.qpayInvoice && o1.qpayInvoice.deepLinks.length >= 6, "Missing QPay invoice");
    assert(o1.ebarimt && o1.ebarimt.type === "individual", "Missing eBarimt receipt");
    console.log(
      `✓ E2E Individual Order verified: ${o1.orderNumber} | 135,000₮ + 6,000₮ = 141,000₮ | QPay + eBarimt`
    );

    // E2E Test Order 2: Organization B2B + GEM MALL Pickup (0₮)
    // Product 981005 (BOM Peptide 24K Gold Power 3 set): salePrice 181,600₮
    const o2Res = await fetch(`${BASE}/api/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        items: [{ productId: 981005, quantity: 1 }],
        deliveryZone: "gem_mall_pickup",
        paymentMethod: "qpay",
        ebarimtType: "organization",
        companyRegister: "5123456",
        companyName: "Тест Гоо Сайхан ХХК",
        customer: {
          fullName: "Байгууллагын Төлөөлөгч",
          phone: "99001122",
        },
      }),
    });
    assert(o2Res.status === 201, `Order 2 returned ${o2Res.status}`);
    const { order: o2 } = await o2Res.json();
    assert(o2.subtotalMnt === 181600, `Expected subtotal 181600, got ${o2.subtotalMnt}`);
    assert(o2.deliveryFeeMnt === 0, `Expected pickup fee 0, got ${o2.deliveryFeeMnt}`);
    assert(o2.totalMnt === 181600, `Expected total 181600, got ${o2.totalMnt}`);
    assert(o2.ebarimt.type === "organization" && o2.ebarimt.companyRegister === "5123456", "B2B eBarimt mismatch");
    console.log(
      `✓ E2E B2B Order verified: ${o2.orderNumber} | GEM Mall Pickup 0₮ | Total 181,600₮ | RD 5123456`
    );

    console.log("\nALL GOLDEN BEAUTY E2E VERIFICATIONS PASSED.");
  } finally {
    server.kill();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
