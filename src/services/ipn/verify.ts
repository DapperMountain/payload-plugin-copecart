import { createHmac, timingSafeEqual } from 'node:crypto'

/**
 * CopeCart IPN signature: Base64(HMAC-SHA256(rawBody, sharedSecret)).
 * Compare against header `X-Copecart-Signature`.
 */
export function signIpnBody(rawBody: string, secret: string): string {
  return createHmac('sha256', secret).update(rawBody, 'utf8').digest('base64')
}

export function verifyIpnSignature(args: {
  rawBody: string
  secret: string
  signatureHeader: string | null | undefined
}): boolean {
  const { rawBody, secret, signatureHeader } = args
  if (!signatureHeader || !secret) return false

  const expected = signIpnBody(rawBody, secret)
  const a = Buffer.from(expected)
  const b = Buffer.from(signatureHeader)

  if (a.length !== b.length) return false
  return timingSafeEqual(a, b)
}
