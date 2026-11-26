/**
 * CopeCart IPN signature: Base64(HMAC-SHA256(rawBody, sharedSecret)).
 * Compare against header `X-Copecart-Signature`.
 */
export declare function signIpnBody(rawBody: string, secret: string): string;
export declare function verifyIpnSignature(args: {
    rawBody: string;
    secret: string;
    signatureHeader: string | null | undefined;
}): boolean;
//# sourceMappingURL=verify.d.ts.map