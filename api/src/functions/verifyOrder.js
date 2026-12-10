import { app } from '@azure/functions';

const CASHFREE_API_VERSION = '2023-08-01';

function getCashfreeBaseUrl() {
  const env = (process.env.CASHFREE_ENV || 'production').trim().toLowerCase();
  return env === 'sandbox'
    ? 'https://sandbox.cashfree.com/pg'
    : 'https://api.cashfree.com/pg';
}

app.http('verify-order', {
  methods: ['GET'],
  authLevel: 'anonymous',
  route: 'verify-order',
  handler: async (request) => {
    const appId = (process.env.CASHFREE_APP_ID || '').trim();
    const secretKey = (process.env.CASHFREE_SECRET_KEY || '').trim();

    if (!appId || !secretKey) {
      return {
        status: 500,
        jsonBody: {
          error:
            'Cashfree credentials (CASHFREE_APP_ID / CASHFREE_SECRET_KEY) are not configured in Azure Static Web App Environment variables.',
        },
      };
    }

    const orderId = String(request.query.get('order_id') || '').trim();
    if (!orderId || !/^[A-Za-z0-9_-]{4,64}$/.test(orderId)) {
      return {
        status: 400,
        jsonBody: { error: 'Invalid or missing order_id.' },
      };
    }

    try {
      const cfResponse = await fetch(
        `${getCashfreeBaseUrl()}/orders/${encodeURIComponent(orderId)}`,
        {
          method: 'GET',
          headers: {
            'x-api-version': CASHFREE_API_VERSION,
            'x-client-id': appId,
            'x-client-secret': secretKey,
          },
        },
      );

      const data = await cfResponse.json();
      if (!cfResponse.ok) {
        return {
          status: cfResponse.status || 502,
          jsonBody: {
            error: data.message || 'Could not verify order with Cashfree.',
          },
        };
      }

      return {
        status: 200,
        jsonBody: {
          order_id: data.order_id,
          order_status: data.order_status,
          paid: data.order_status === 'PAID',
          order_amount: data.order_amount,
          order_currency: data.order_currency,
          order_note: data.order_note,
          customer_details: data.customer_details || {},
        },
      };
    } catch (err) {
      return {
        status: 500,
        jsonBody: {
          error: err?.message || 'Unexpected error verifying Cashfree payment.',
        },
      };
    }
  },
});
