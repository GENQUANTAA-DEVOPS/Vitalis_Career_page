const CASHFREE_API_VERSION = '2023-08-01';

function getCashfreeBaseUrl() {
  const env = (process.env.CASHFREE_ENV || 'production').toLowerCase();
  return env === 'sandbox'
    ? 'https://sandbox.cashfree.com/pg'
    : 'https://api.cashfree.com/pg';
}

function normalizePhone(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  if (digits.length >= 10) {
    return digits.slice(-10);
  }
  return '';
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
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

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    const name = String(body.name || '').trim();
    const email = String(body.email || '').trim();
    const phone = normalizePhone(body.phone);
    const programmeTitle = String(body.programmeTitle || 'VITALIS Programme Registration').trim();
    const programmeId = String(body.programmeId || '1').trim();
    const background = String(body.background || '').trim();

    if (!name || !email || phone.length !== 10) {
      return res.status(400).json({
        error: 'Please provide a valid full name, email address, and 10-digit mobile number.',
      });
    }

    // Enforce initial registration amount strictly server-side (default Rs. 1200)
    const orderAmount = Number(process.env.REGISTRATION_AMOUNT_INR || 1200);
    if (!Number.isFinite(orderAmount) || orderAmount < 1200) {
      return res.status(500).json({ error: 'Invalid server registration fee configuration.' });
    }

    const env = (process.env.CASHFREE_ENV || 'production').toLowerCase();
    const proto = req.headers['x-forwarded-proto'] || 'https';
    const host = req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000';
    const baseOrigin = req.headers.origin || `${proto}://${host}`;

    const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
    const orderId = `VTL_${Date.now()}_${suffix}`;
    const customerId = `CUST_${phone}`;

    const payload = {
      order_id: orderId,
      order_amount: orderAmount,
      order_currency: 'INR',
      order_note: `Initial Registration: ${programmeTitle} (${background || 'Applicant'})`.slice(0, 200),
      customer_details: {
        customer_id: customerId,
        customer_name: name.slice(0, 100),
        customer_email: email.slice(0, 100),
        customer_phone: phone,
      },
      order_meta: {
        return_url: `${baseOrigin}/?order_id={order_id}`,
      },
      order_tags: {
        programme_id: programmeId.slice(0, 40),
        source: 'vitalis-catalog',
      },
    };

    const cfResponse = await fetch(`${getCashfreeBaseUrl()}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-version': CASHFREE_API_VERSION,
        'x-client-id': appId,
        'x-client-secret': secretKey,
      },
      body: JSON.stringify(payload),
    });

    const data = await cfResponse.json();

    if (!cfResponse.ok || !data.payment_session_id) {
      return res.status(cfResponse.status || 502).json({
        error: data.message || 'Unable to create Cashfree payment order.',
      });
    }

    return res.status(200).json({
      order_id: data.order_id,
      payment_session_id: data.payment_session_id,
      order_amount: data.order_amount,
      order_currency: data.order_currency,
      mode: env === 'sandbox' ? 'sandbox' : 'production',
    });
  } catch (err) {
    return res.status(500).json({
      error: err?.message || 'Unexpected error creating Cashfree order.',
    });
  }
}
