import { createHash } from "node:crypto"

/**
 * PayFast (South African payment gateway) integration.
 *
 * Flow:
 *  1. Checkout creates a pending order, then the browser POSTs a signed form to PayFast.
 *  2. The customer pays on PayFast's site and is sent back to return_url (or cancel_url).
 *  3. PayFast separately POSTs an Instant Transaction Notification (ITN) to notify_url.
 *     Only the ITN marks an order as paid, and only after it passes every check in verifyItn.
 *
 * Defaults are PayFast's public sandbox test merchant, so no account or money is needed.
 */
export const SANDBOX = {
  merchantId: "10000100",
  merchantKey: "46f0cd694581a",
  passphrase: "jt7NOE43FZPn",
}

export function payfastConfig() {
  const sandbox = process.env.PAYFAST_SANDBOX !== "false"
  return {
    sandbox,
    merchantId: process.env.PAYFAST_MERCHANT_ID ?? SANDBOX.merchantId,
    merchantKey: process.env.PAYFAST_MERCHANT_KEY ?? SANDBOX.merchantKey,
    passphrase: process.env.PAYFAST_PASSPHRASE ?? SANDBOX.passphrase,
    processUrl: sandbox ? "https://sandbox.payfast.co.za/eng/process" : "https://www.payfast.co.za/eng/process",
    validateUrl: sandbox ? "https://sandbox.payfast.co.za/eng/query/validate" : "https://www.payfast.co.za/eng/query/validate",
  }
}

/** PHP-style urlencode, which PayFast's signature uses: spaces become "+", and !*'()~ are encoded too. */
export function phpUrlEncode(value: string): string {
  return encodeURIComponent(value)
    .replace(/%20/g, "+")
    .replace(/[!'()*~]/g, (c) => "%" + c.charCodeAt(0).toString(16).toUpperCase())
}

/** MD5 of "key=value&key=value...&passphrase=..." over the fields, in order. */
export function signature(fields: [string, string][], passphrase: string, { skipEmpty = true } = {}): string {
  const parts = fields.filter(([, v]) => !skipEmpty || v !== "").map(([k, v]) => `${k}=${phpUrlEncode(v.trim())}`)
  if (passphrase) parts.push(`passphrase=${phpUrlEncode(passphrase.trim())}`)
  return createHash("md5").update(parts.join("&")).digest("hex")
}

export interface PaymentRequest {
  reference: string
  totalCents: number
  itemName: string
  firstName: string
  lastName: string
  email: string
}

/** The signed fields for the PayFast checkout form, in the order PayFast documents. */
export function buildPaymentForm(req: PaymentRequest, baseUrl: string) {
  const cfg = payfastConfig()
  const fields: [string, string][] = [
    ["merchant_id", cfg.merchantId],
    ["merchant_key", cfg.merchantKey],
    ["return_url", `${baseUrl}/checkout/success?order=${encodeURIComponent(req.reference)}`],
    ["cancel_url", `${baseUrl}/checkout/cancel?order=${encodeURIComponent(req.reference)}`],
    ["notify_url", `${baseUrl}/api/payfast/notify`],
    ["name_first", req.firstName.slice(0, 100)],
    ["name_last", req.lastName.slice(0, 100)],
    ["email_address", req.email.slice(0, 100)],
    ["m_payment_id", req.reference],
    ["amount", (req.totalCents / 100).toFixed(2)],
    ["item_name", req.itemName.slice(0, 100)],
  ]
  fields.push(["signature", signature(fields, cfg.passphrase)])
  return { action: cfg.processUrl, fields: fields.filter(([, v]) => v !== "") }
}

export interface ItnResult {
  valid: boolean
  reason?: string
  reference?: string
  paymentRef?: string
  status?: string
  amountCents?: number
}

type Validator = (paramString: string) => Promise<boolean>

/** Ask PayFast's server to confirm the notification really came from them. */
export const validateWithPayfast: Validator = async (paramString) => {
  const res = await fetch(payfastConfig().validateUrl, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: paramString,
    signal: AbortSignal.timeout(10_000),
  })
  return (await res.text()).trim() === "VALID"
}

/**
 * Check an ITN body (the raw x-www-form-urlencoded string, field order preserved):
 *  1. the signature matches (recomputed with our passphrase);
 *  2. it's for our merchant account;
 *  3. PayFast's validate endpoint confirms it.
 * The order amount is checked afterwards, against the database, in markOrderPaid.
 */
export async function verifyItn(rawBody: string, validate: Validator = validateWithPayfast): Promise<ItnResult> {
  const cfg = payfastConfig()
  const pairs = [...new URLSearchParams(rawBody).entries()]
  const data = Object.fromEntries(pairs)
  const withoutSig = pairs.filter(([k]) => k !== "signature")
  // ITN signatures include empty fields, unlike checkout signatures.
  if (signature(withoutSig, cfg.passphrase, { skipEmpty: false }) !== data.signature) return { valid: false, reason: "Bad signature" }
  if (data.merchant_id !== cfg.merchantId) return { valid: false, reason: "Wrong merchant" }
  const paramString = withoutSig.map(([k, v]) => `${k}=${phpUrlEncode(v)}`).join("&")
  if (!(await validate(paramString))) return { valid: false, reason: "PayFast did not confirm the notification" }
  return {
    valid: true,
    reference: data.m_payment_id,
    paymentRef: data.pf_payment_id,
    status: data.payment_status,
    amountCents: Math.round(Number(data.amount_gross) * 100),
  }
}
