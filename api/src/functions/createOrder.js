import { app } from '@azure/functions';

const CASHFREE_API_VERSION = '2023-08-01';

function getCashfreeBaseUrl() {
  const env = (process.env.CASHFREE_ENV || 'production').trim().toLowerCase();
  return env === 'sandbox'
    ? 'https://sandbox.cashfree.com/pg'
    : 'https://api.cashfree.com/pg';
}

function normalizePhone(rawPhone) {
  const digits = String(rawPhone || '').replace(/\D/g, '');
  return digits.length >= 10 ? digits.slice(-10) : '';
}

app.http('create-order', {
  methods: ['POST'],
  authLevel: 'anonymous',
  route: 'create-order',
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

    try {
      const body = await request.json();
      const name = String(body?.name || '').trim();
      const email = String(body?.email || '').trim();
      const phone = normalizePhone(body?.phone);
      const programmeTitle = String(
        body?.programmeTitle || 'VITALIS Programme Registration',
      ).trim();
      const programmeId = String(body?.programmeId || '1').trim();
      const background = String(body?.background || '').trim();
      const ageGroup = String(body?.ageGroup || '').trim();
      const referralCode = String(body?.referralCode || '').trim();

      if (!name || !email || phone.length !== 10) {
        return {
          status: 400,
          jsonBody: {
            error: 'Please provide a valid full name, email address, and 10-digit mobile number.',
          },
        };
      }

      const orderAmount = Number(process.env.REGISTRATION_AMOUNT_INR || 1200);
      if (!Number.isFinite(orderAmount) || orderAmount < 1200) {
        return {
          status: 500,
          jsonBody: { error: 'Invalid server registration fee configuration.' },
        };
      }

      const env = (process.env.CASHFREE_ENV || 'production').trim().toLowerCase();
      const originHeader = request.headers.get('origin');
      const fwdProto = request.headers.get('x-forwarded-proto') || 'https';
      const fwdHost = request.headers.get('x-forwarded-host') || request.headers.get('host');
      const baseOrigin =
        originHeader || (fwdHost ? `${fwdProto}://${fwdHost}` : 'https://www.vitalisgenquantaa.com');

      const suffix = Math.random().toString(36).slice(2, 7).toUpperCase();
      const orderId = `VTL_${Date.now()}_${suffix}`;
      const customerId = `CUST_${phone}`;

      const payload = {
        order_id: orderId,
        order_amount: orderAmount,
        order_currency: 'INR',
        order_note: `Pre-Reg: ${programmeTitle} | ${background || 'Applicant'}${ageGroup ? ` | Age ${ageGroup}` : ''}${referralCode ? ` | Ref: ${referralCode}` : ''}`.slice(
          0,
          200,
        ),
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
          source: 'vitalis-azure-swa',
          ...(referralCode ? { referral_code: referralCode.slice(0, 40) } : {}),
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
        return {
          status: cfResponse.status || 502,
          jsonBody: {
            error: data.message || 'Unable to create Cashfree payment order.',
          },
        };
      }

      return {
        status: 200,
        jsonBody: {
          order_id: data.order_id,
          payment_session_id: data.payment_session_id,
          order_amount: data.order_amount,
          order_currency: data.order_currency,
          mode: env === 'sandbox' ? 'sandbox' : 'production',
        },
      };
    } catch (err) {
      return {
        status: 500,
        jsonBody: {
          error: err?.message || 'Unexpected error creating Cashfree order.',
        },
      };
    }
  },
});
