import { describe, expect, it } from 'bun:test'

import { signIpnBody, verifyIpnSignature } from './verify.js'

describe('verifyIpnSignature', () => {
  const secret = 'test-shared-secret'
  const body = '{"event_type":"payment.made","transaction_id":"abc"}'

  it('accepts a valid HMAC signature', () => {
    const signature = signIpnBody(body, secret)
    expect(verifyIpnSignature({ rawBody: body, secret, signatureHeader: signature })).toBe(true)
  })

  it('rejects a wrong signature', () => {
    expect(
      verifyIpnSignature({ rawBody: body, secret, signatureHeader: 'not-a-valid-sig==' }),
    ).toBe(false)
  })

  it('rejects missing signature', () => {
    expect(verifyIpnSignature({ rawBody: body, secret, signatureHeader: null })).toBe(false)
  })
})
