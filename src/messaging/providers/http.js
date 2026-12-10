import { config } from '../../config.js';

export default {
  name: 'http',
  async send({ to, text }) {
    const { outboundUrl, outboundToken } = config.messaging;
    if (!outboundUrl) throw new Error('OUTBOUND_WEBHOOK_URL is not set');

    const res = await fetch(outboundUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(outboundToken && { Authorization: `Bearer ${outboundToken}` }),
      },
      body: JSON.stringify({ to, text }),
    });

    if (!res.ok) throw new Error(`Outbound send failed: ${res.status}`);
    return { provider: 'http', delivered: true, status: res.status };
  },
};
