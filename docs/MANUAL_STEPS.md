# Manual Steps — erxes 3.0 Administrative Configuration (Golden Beauty Store)

Because `erxes (3.0)` is currently **NOT SET** for the Golden Beauty Store account, all administrative merchant onboarding, tax PosAPI registration, and secret provisioning must be completed in the actual erxes 3.0 admin environment (never hard-coded in frontend code):

---

## [1.2] Payment Setup (QPay)
- **erxes Admin Path:** `Settings → Payments → QPay`
- **Steps:**
  1. Connect Golden Beauty Store's QPay v2 merchant credentials (`username`, `password`, `invoice_code`) and settlement bank account.
  2. Configure the webhook callback URL to `https://<your-domain>/api/payments/qpay/callback` (or the erxes `payment_api` callback URL) for automatic 100% payment verification.
  3. Set environment variables in **Vercel Project → Settings → Environment Variables** (`QPAY_BASE_URL`, `QPAY_USERNAME`, `QPAY_PASSWORD`, `QPAY_INVOICE_CODE`, `QPAY_CALLBACK_URL`, `QPAY_WEBHOOK_SECRET`, `ERXES_API_URL`, `ERXES_APP_TOKEN`).
  4. Optional installment partners advertised by Golden Beauty Store (StorePay, Pocket Zero, LendPay, TusPlus) should also be activated in `Settings → Payments` once merchant contracts are linked to erxes.

---

## [1.3] eBarimt Setup (PosAPI 3.0)
- **erxes Admin Path:** `Settings → Integrations → eBarimt (PosAPI)`
- **Steps:**
  1. Register Golden Beauty Store's PosAPI 3.0 endpoint, Merchant TIN / Company Register, Branch Number, and District Code (Баянгол дүүрэг / GEM Mall 2F #211).
  2. Enable both **Individual (Хувь хүн)** and **Organization / B2B (Байгууллага — 7 оронтой РД)** receipt modes.
  3. Map GS1 / VAT tax classification codes for imported Korean skincare & color cosmetics across all 120 SKUs.
  4. Set `EBARIMT_POSAPI_URL`, `EBARIMT_MERCHANT_TIN`, `EBARIMT_BRANCH_NO`, and `EBARIMT_DISTRICT_CODE` in Vercel.

---

## [1.4] Delivery Zones & Order Statuses (erxes Backend Sync)
- Storefront delivery zones (`ub_standard` 6,000₮ · 24–48h, `countryside_cargo` 6,000₮, `gem_mall_pickup` 0₮ at GEM Mall 2F #211) and the 6-stage order lifecycle are implemented in [`src/lib/order-config.ts`](../src/lib/order-config.ts).
- **erxes Admin Path:** `Settings → e-Commerce → Delivery Zones & Order Statuses` — mirror the same 3 delivery options and 6 order statuses in erxes once provisioned.

---

## [1.5] Live Production Test Order (QPay + eBarimt)
- Storefront cart → delivery zone calculation → QPay invoice architecture → B2C/B2B eBarimt receipt architecture → printable confirmation is verified via `npm run verify:e2e`.
- Once `[1.2]` and `[1.3]` are configured in erxes 3.0, complete one live QPay settlement test and verify live PosAPI eBarimt lottery/QR issuance and order sync in `Sales → Orders`.
