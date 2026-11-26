import type { CopecartIpnPayload } from './catalog.js'

/** Promoted Admin fields derived from an IPN body. */
export type NormalizedPaymentFields = {
  transactionId: string | null
  eventType: string | null
  orderId: string | null
  productId: string | null
  productName: string | null
  transactionType: string | null
  paymentStatus: string | null
  paymentMethod: string | null
  paymentPlan: string | null
  transactionAmount: number | null
  transactionCurrency: string | null
  buyerEmail: string | null
  buyerId: string | null
  testPayment: boolean
  isUpsell: boolean
  isAddon: boolean
  isCancelledFor: string | null
  transactionDate: string | null
  quantity: number | null
  rateNumber: number | null
  raw: CopecartIpnPayload
}

function asString(value: unknown): string | null {
  if (typeof value === 'string' && value.length) return value
  if (typeof value === 'number' && Number.isFinite(value)) return String(value)
  return null
}

function asNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value
  if (typeof value === 'string' && value.trim() && !Number.isNaN(Number(value))) {
    return Number(value)
  }
  return null
}

function asBoolean(value: unknown): boolean {
  return value === true || value === 'true'
}

export function normalizeIpnPayload(ipn: CopecartIpnPayload): NormalizedPaymentFields {
  return {
    transactionId: asString(ipn.transaction_id),
    eventType: asString(ipn.event_type),
    orderId: asString(ipn.order_id),
    productId: asString(ipn.product_id),
    productName: asString(ipn.product_name),
    transactionType: asString(ipn.transaction_type),
    paymentStatus: asString(ipn.payment_status),
    paymentMethod: asString(ipn.payment_method),
    paymentPlan: asString(ipn.payment_plan),
    transactionAmount: asNumber(ipn.transaction_amount),
    transactionCurrency: asString(ipn.transaction_currency),
    buyerEmail: asString(ipn.buyer_email),
    buyerId: asString(ipn.buyer_id),
    testPayment: asBoolean(ipn.test_payment),
    isUpsell: asBoolean(ipn.is_upsell),
    isAddon: asBoolean(ipn.is_addon),
    isCancelledFor: asString(ipn.is_cancelled_for),
    transactionDate: asString(ipn.transaction_date),
    quantity: asNumber(ipn.quantity),
    rateNumber: asNumber(ipn.rate_number),
    raw: ipn,
  }
}

export function parseIpnJson(rawBody: string): CopecartIpnPayload {
  const parsed: unknown = JSON.parse(rawBody)
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('IPN body must be a JSON object')
  }
  return parsed as CopecartIpnPayload
}
