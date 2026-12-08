const CASHFREE_API_VERSION = '2023-08-01';

function getCashfreeBaseUrl() {
  const env = (process.env.CASHFREE_ENV || 'production').toLowerCase();
  return env === 'sandbox'
    ? 'https://sandbox.cashfree.com/pg'
    : 'https://api.cashfree.com/pg';
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const appId = process.env.CASHFREE_APP_ID;
  const secretKey = process.env.CASHFREE_SECRET_KEY;

  if (!appId || !secretKey) {
    return res.status(500).json({
      error:
        'Cashfree server credentials (CASHFREE_APP_ID / CASHFREE_SECRET_KEY) are not configured in Vercel Environment Variables.',
    });
  }

  const orderId = String(req.query?.order_id || '').trim();
  if (!orderId || !/^[A-Za-z0-9_-]{4,64}$/.test(orderId)) {
    return res.status(400).json({ error: 'Invalid or missing order_id.' });
  }

  try {
    const cfResponse = await fetch(`${getCashfreeBaseUrl()}/orders/${encodeURIComponent(orderId)}`, {
      method: 'GET',
      headers: {
        'x-api-version': CASHFREE_API_VERSION,
        'x-client-id': appId,
        'x-client-secret': secretKey,
      },
    });

    const data = await cfResponse.json();
    if (!cfResponse.ok) {
      return res.status(cfResponse.status || 502).json({
        error: data.message || 'Could not verify order with Cashfree.',
      });
    }

    return res.status(200).json({
      order_id: data.order_id,
      order_status: data.order_status,
      paid: data.order_status === 'PAID',
      order_amount: data.order_amount,
      order_currency: data.order_currency,
      order_note: data.order_note,
      customer_details: data.customer_details || {},
    });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || 'Unexpected error verifying Cashfree payment.',
    });
  }
}
