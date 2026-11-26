/**
 * CopeCart IPN parameter catalog — IPN_CopeCart_v_1.6.7.
 * Enums preserve vendor spellings (e.g. successed_refunded, cancelation_reason).
 */

export const COPECART_EVENT_TYPES = [
  'payment.made',
  'payment.trial',
  'payment.failed',
  'payment.pending',
  'payment.refunded',
  'payment.charged_back',
  'payment.recurring.cancelled',
  'payment.recurring.upcoming',
] as const

export type CopecartEventType = (typeof COPECART_EVENT_TYPES)[number]

export const COPECART_PAYMENT_STATUSES = [
  'paid',
  'pending',
  'trial',
  'failed',
  'upcoming',
  'successed_refunded',
  'failed_refunded',
  'chargeback_succeeded',
  'chargeback_failed',
  'failed_as_chargeback',
  'test_paid',
  'test_trial',
  'test_successed_refunded',
] as const

export const COPECART_TRANSACTION_TYPES = ['sale', 'refund', 'chargeback'] as const

export const COPECART_PAYMENT_METHODS = [
  'credit_card',
  'sepa',
  'sofort',
  'paypal',
  'invoice',
  'test',
] as const

export const COPECART_PAYMENT_PLANS = [
  'one_time_payment',
  'breakdown_payment',
  'abonnement',
] as const

export const COPECART_PRODUCT_TYPES = [
  'digital',
  'electronic_book',
  'event',
  'physical',
  'printed_book',
  'services',
] as const

export const COPECART_FREQUENCIES = [
  'daily',
  'weekly',
  'biweekly',
  'monthly',
  'quarterly',
  'half_yearly',
  'yearly',
] as const

export const COPECART_ORDER_SOURCES = ['shopping_cart', 'phone_offer'] as const

/** Loose IPN body — all PDF fields optional at parse time; extras kept via passthrough. */
export type CopecartIpnPayload = {
  event_type?: string
  order_id?: string
  transaction_id?: string
  product_id?: string
  product_name?: string
  product_type?: string
  product_internal_name?: string
  transaction_type?: string
  payment_status?: string
  payment_method?: string
  payment_plan?: string
  transaction_amount?: number
  transaction_earned_amount?: number
  transaction_vat_amount?: number
  transaction_currency?: string
  transaction_date?: string
  transaction_processed_at?: string
  buyer_email?: string
  buyer_id?: string
  buyer_firstname?: string
  buyer_lastname?: string
  test_payment?: boolean
  is_upsell?: boolean
  is_addon?: boolean
  is_cancelled_for?: string
  quantity?: number
  rate_number?: number
  [key: string]: unknown
}

export function isCopecartEventType(value: unknown): value is CopecartEventType {
  return typeof value === 'string' && (COPECART_EVENT_TYPES as readonly string[]).includes(value)
}

export function isTestIpn(ipn: CopecartIpnPayload): boolean {
  if (ipn.test_payment === true) return true
  const status = ipn.payment_status
  return typeof status === 'string' && status.startsWith('test_')
}
