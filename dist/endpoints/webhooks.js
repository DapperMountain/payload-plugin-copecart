import { getCopecartOptions } from '../options-store.js';
import { ingestIpn } from '../services/ipn/ingest.js';
import { parseIpnJson } from '../services/ipn/normalize.js';
import { verifyIpnSignature } from '../services/ipn/verify.js';
const OK = () => new Response('OK', {
    status: 200,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
});
async function readRawBody(req) {
    if (typeof req.text === 'function') {
        return req.text();
    }
    throw new Error('Request raw body is not available (req.text missing)');
}
export function buildWebhooksEndpoint() {
    const { endpointPath } = getCopecartOptions();
    return {
        path: endpointPath,
        method: 'post',
        handler: async (req) => {
            const { secret } = getCopecartOptions();
            let rawBody;
            try {
                rawBody = await readRawBody(req);
            }
            catch (error) {
                req.payload.logger.error(`CopeCart IPN: failed to read body — ${error instanceof Error ? error.message : error}`);
                return new Response('Bad Request', { status: 400 });
            }
            const signature = req.headers.get('x-copecart-signature') ?? req.headers.get('X-Copecart-Signature');
            if (!verifyIpnSignature({ rawBody, secret, signatureHeader: signature })) {
                req.payload.logger.warn('CopeCart IPN: invalid signature');
                return new Response('Unauthorized', { status: 401 });
            }
            let ipn;
            try {
                ipn = parseIpnJson(rawBody);
            }
            catch (error) {
                req.payload.logger.error(`CopeCart IPN: invalid JSON — ${error instanceof Error ? error.message : error}`);
                return new Response('Bad Request', { status: 400 });
            }
            try {
                await ingestIpn({ req, ipn });
            }
            catch (error) {
                // Failed to persist — withhold OK so CopeCart retries.
                req.payload.logger.error(`CopeCart IPN: persist failed — ${error instanceof Error ? error.message : error}`);
                return new Response('Internal Server Error', { status: 500 });
            }
            return OK();
        },
    };
}
