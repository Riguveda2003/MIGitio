import 'dotenv/config';
import express from 'express';
import { timingSafeEqual, createHmac } from 'node:crypto';
const app = express();
app.get('/health', (_req,res) => res.json({ status: 'ok', project: 'Migitio' }));
// Signature verification is deliberately configurable; confirm provider-specific
// algorithm, signing payload and header before enabling production deliveries.
app.post('/calls/webhook', express.raw({ type: 'application/json', limit: '1mb' }), (req,res) => {
  const secret = process.env.SARVAM_WEBHOOK_SECRET;
  const headerName = process.env.SARVAM_WEBHOOK_SIGNATURE_HEADER;
  if (!secret || !headerName) return res.status(503).json({ error: 'Webhook verification not configured' });
  const supplied = req.get(headerName);
  if (!supplied || !Buffer.isBuffer(req.body)) return res.status(401).json({ error: 'Missing signature' });
  // Example HMAC-SHA256 raw-body verifier, NOT verified as Sarvam's signature scheme.
  const expected = createHmac('sha256', secret).update(req.body).digest('hex');
  const actual = supplied.replace(/^sha256=/i, '');
  if (!/^[a-f0-9]{64}$/i.test(actual) || !timingSafeEqual(Buffer.from(actual,'hex'),Buffer.from(expected,'hex')))
    return res.status(401).json({ error: 'Invalid signature' });
  let event: Record<string, unknown>;
  try { event = JSON.parse(req.body.toString('utf8')); } catch { return res.status(400).json({ error: 'Invalid JSON' }); }
  const variables = (event.output_agent_variables ?? {}) as Record<string,unknown>;
  // Avoid logging phone numbers, caller names, transcripts or raw payloads.
  console.log('Verified event received', { interactionId: event.interaction_id ?? null, outcome: variables.call_outcome ?? null });
  return res.json({ received: true });
});
const port = Number(process.env.PORT ?? 3000);
if (process.env.NODE_ENV !== 'test') app.listen(port, () => console.log(`Migitio webhook receiver on port ${port}`));
export { app };
