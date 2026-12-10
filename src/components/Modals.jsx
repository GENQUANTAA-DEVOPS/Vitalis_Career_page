import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle2,
  MessageCircle,
  ExternalLink,
  CreditCard,
  ShieldCheck,
  Loader2,
  AlertCircle,
  Download,
  PhoneCall,
  Mail,
} from 'lucide-react';
import { load } from '@cashfreepayments/cashfree-js';
import {
  DEMO_REGISTRATION_URL,
  LMS_PORTAL_URL,
  INITIAL_REGISTRATION_FEE_INR,
  WHATSAPP_CONFIG,
  CONTACT_EMAIL,
  BROCHURE_URL,
  BEGINNER_COURSES,
} from '../data/curriculumData';

export function CompareModal({ programmes, onClose, onSelectForSyllabus }) {
  if (!programmes || programmes.length === 0) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Compare Programmes">
      <div className="modal-panel" style={{ maxWidth: 1020 }}>
        <div className="modal-header">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 2 }}>
              Side-by-Side Comparison
            </div>
            <h3 style={{ fontSize: '1.35rem' }}>Compare Selected Programmes</h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ overflowX: 'auto' }}>
          <table className="hbs-table">
            <thead>
              <tr>
                <th style={{ width: 170 }}>Attribute</th>
                {programmes.map((p) => (
                  <th key={p.id}>
                    Track 0{p.id}: {p.shortTitle}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 700 }}>Credential Tier</td>
                {programmes.map((p) => (
                  <td key={p.id}>{p.tierBadge}</td>
                ))}
              </tr>
              <tr>
                <td style={{ fontWeight: 700 }}>Duration &amp; Hours</td>
                {programmes.map((p) => (
                  <td key={p.id}>
                    {p.durationDays} days • {p.scheduledHours} academic hours
                  </td>
                ))}
              </tr>
              <tr>
                <td style={{ fontWeight: 700 }}>Programme Fee</td>
                {programmes.map((p) => (
                  <td key={p.id} style={{ fontWeight: 700, color: '#a51c30' }}>
                    {p.feeFormatted} + 18% GST
                  </td>
                ))}
              </tr>
              <tr>
                <td style={{ fontWeight: 700 }}>Modules</td>
                {programmes.map((p) => (
                  <td key={p.id}>{p.modules.length} structured modules</td>
                ))}
              </tr>
              <tr>
                <td style={{ fontWeight: 700 }}>Entry Criteria</td>
                {programmes.map((p) => (
                  <td key={p.id} style={{ fontSize: '0.84rem' }}>
                    {p.entryRequirements}
                  </td>
                ))}
              </tr>
              <tr>
                <td style={{ fontWeight: 700 }}>Capstone Project</td>
                {programmes.map((p) => (
                  <td key={p.id} style={{ fontSize: '0.84rem' }}>
                    {p.capstone}
                  </td>
                ))}
              </tr>
              <tr>
                <td style={{ fontWeight: 700 }}>Career Pathways</td>
                {programmes.map((p) => (
                  <td key={p.id} style={{ fontSize: '0.84rem' }}>
                    {p.careers.join(' • ')}
                  </td>
                ))}
              </tr>
              <tr>
                <td style={{ fontWeight: 700 }}>Inspect</td>
                {programmes.map((p) => (
                  <td key={p.id}>
                    <button
                      type="button"
                      className="btn btn-crimson btn-sm"
                      onClick={() => {
                        onSelectForSyllabus(p.id);
                        onClose();
                      }}
                    >
                      Open Syllabus
                    </button>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function InquiryModal({ programmes, initialProgramme, onClose }) {
  const isDemoInitial = initialProgramme === 'demo';
  const [selectedId, setSelectedId] = useState(
    isDemoInitial
      ? 'demo'
      : initialProgramme
        ? String(initialProgramme.id)
        : String(programmes[0].id),
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [background, setBackground] = useState('Engineering / IT / CS');
  const [submittedWhatsApp, setSubmittedWhatsApp] = useState(false);
  const [paying, setPaying] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [verifiedPayment, setVerifiedPayment] = useState(null);

  const isDemo = selectedId === 'demo';
  const beginnerMatch = BEGINNER_COURSES.find((b) => String(b.id) === selectedId);
  const chosen = isDemo
    ? {
        id: 'demo',
        title: 'Live Demo Session on AI in Healthcare (12th Dec, 5:00 PM IST)',
        durationDays: 1,
        feeFormatted: 'No Fee to Attend',
      }
    : beginnerMatch
      ? {
          id: beginnerMatch.id,
          title: `${beginnerMatch.title} (Ultra Short Term • 5 Days)`,
          durationDays: beginnerMatch.durationDays,
          feeFormatted: `${beginnerMatch.courseFeeFormatted} + 18% GST (${beginnerMatch.totalFeeFormatted} total)`,
          isBeginner: true,
        }
      : programmes.find((p) => String(p.id) === selectedId) || programmes[0];

  const buildWhatsAppUrl = (extraOrderId = '') => {
    const feeLine = isDemo
      ? 'Live Online • No Fee to Attend'
      : chosen.isBeginner
        ? `${chosen.durationDays} Days (45 Hrs) • ${chosen.feeFormatted}`
        : `${chosen.durationDays} Days • ${chosen.feeFormatted} + 18% GST`;
    const lines = [
      '*VITALIS Career Development — Enrollment / Inquiry*',
      `*Track / Session:* ${chosen.title}`,
      `*Format / Tuition:* ${feeLine}`,
      `*Full Name:* ${name.trim()}`,
      `*Email:* ${email.trim()}`,
      `*Phone:* ${phone.trim()}`,
      `*Background:* ${background}`,
    ];
    if (extraOrderId) {
      lines.push(`*Initial Registration Paid:* ₹${INITIAL_REGISTRATION_FEE_INR} (Order ID: ${extraOrderId})`);
    }
    return `https://wa.me/${WHATSAPP_CONFIG.numberRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    setPaymentError('');
    window.open(buildWhatsAppUrl(), '_blank', 'noopener,noreferrer');
    setSubmittedWhatsApp(true);
  };

  const handleCashfreePayment = async () => {
    setPaymentError('');
    const digits = phone.replace(/\D/g, '');
    if (!name.trim() || !email.trim() || digits.length < 10) {
      setPaymentError('Please enter your full name, valid email address, and 10-digit phone number.');
      return;
    }

    setPaying(true);
    try {
      const orderRes = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: digits.slice(-10),
          background,
          programmeId: chosen.id,
          programmeTitle: chosen.title,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.payment_session_id) {
        throw new Error(
          orderData.error ||
            'Payment gateway endpoint is unavailable in plain local Vite dev mode. Deploy on Vercel or run `vercel dev` with Cashfree environment keys.',
        );
      }

      const cashfree = await load({
        mode: orderData.mode === 'sandbox' ? 'sandbox' : 'production',
      });

      const result = await cashfree.checkout({
        paymentSessionId: orderData.payment_session_id,
        redirectTarget: '_modal',
      });

      if (result?.error) {
        throw new Error(result.error.message || 'Payment was cancelled or failed.');
      }

      const verifyRes = await fetch(
        `/api/verify-order?order_id=${encodeURIComponent(orderData.order_id)}`,
      );
      const verifyData = await verifyRes.json();
      if (!verifyRes.ok) {
        throw new Error(verifyData.error || 'Could not verify payment status.');
      }

      setVerifiedPayment(verifyData);
    } catch (err) {
      setPaymentError(err?.message || 'Unable to initiate Cashfree checkout.');
    } finally {
      setPaying(false);
    }
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Admissions and Registration">
      <div className="modal-panel" style={{ maxWidth: 660 }}>
        <div className="modal-header">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 2 }}>
              {isDemo ? 'Live Online Event • 12th Dec, 5:00 PM IST' : 'VITALIS Admissions Screening • Hyderabad'}
            </div>
            <h3 style={{ fontSize: '1.35rem' }}>
              {isDemo
                ? 'Register for Demo Session on AI in Healthcare'
                : `Apply Now: Pay Screening Fee (₹${INITIAL_REGISTRATION_FEE_INR})`}
            </h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {verifiedPayment ? (
            <div style={{ textAlign: 'center', padding: '18px 8px' }}>
              {verifiedPayment.paid ? (
                <CheckCircle2 size={46} color="#14833e" style={{ marginBottom: 12 }} />
              ) : (
                <AlertCircle size={46} color="#b4822c" style={{ marginBottom: 12 }} />
              )}
              <h4 style={{ fontSize: '1.3rem', marginBottom: 8 }}>
                {verifiedPayment.paid
                  ? 'Initial Registration Payment Verified'
                  : `Payment Status: ${verifiedPayment.order_status}`}
              </h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--hbs-slate)', marginBottom: 14 }}>
                Order ID: <strong>{verifiedPayment.order_id}</strong> • Amount:{' '}
                <strong>
                  ₹{verifiedPayment.order_amount} {verifiedPayment.order_currency}
                </strong>
                <br />
                Programme: <strong>{chosen.title}</strong>
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <a
                  href={LMS_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-crimson"
                >
                  Open Vitalis LMS Portal
                  <ExternalLink size={15} />
                </a>
                <a
                  href={buildWhatsAppUrl(verifiedPayment.order_id)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={15} />
                  Send Receipt on WhatsApp
                </a>
              </div>
            </div>
          ) : submittedWhatsApp ? (
            <div style={{ textAlign: 'center', padding: '20px 10px' }}>
              <CheckCircle2 size={44} color="#115e67" style={{ marginBottom: 12 }} />
              <h4 style={{ fontSize: '1.25rem', marginBottom: 8 }}>
                {isDemo ? 'Demo Inquiry Prepared' : 'Academic Inquiry Recorded'}
              </h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--hbs-slate)', marginBottom: 18 }}>
                Thank you, <strong>{name}</strong>. Your details for{' '}
                <strong>{chosen.title}</strong> have been prepared for VITALIS Admissions on
                WhatsApp ({WHATSAPP_CONFIG.numberDisplay}).
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={16} />
                  Open WhatsApp ({WHATSAPP_CONFIG.numberDisplay})
                </a>
                <button type="button" className="btn btn-outline-dark" onClick={onClose}>
                  Return to Curriculum Catalog
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleWhatsAppSubmit} className="form-grid">
              <div className="form-field full">
                <label htmlFor="inq-prog">Session or Programme of Interest</label>
                <select
                  id="inq-prog"
                  value={selectedId}
                  onChange={(e) => setSelectedId(e.target.value)}
                >
                  <option value="demo">
                    Live Demo Session on AI in Healthcare — 12th Dec, 5:00 PM IST (Free • Live Online)
                  </option>
                  <optgroup label="Specialised & Professional Programmes (90 / 45 Days)">
                    {programmes.map((p) => (
                      <option key={p.id} value={String(p.id)}>
                        0{p.id}. {p.title} — {p.durationDays} Days ({p.feeFormatted} + 18% GST)
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="Ultra Short Term Courses (Beginner Level • 5 Days / 45 Hours)">
                    {BEGINNER_COURSES.map((b) => (
                      <option key={b.id} value={String(b.id)}>
                        B{b.sno}. {b.title} — 5 Days ({b.totalFeeFormatted} incl. 18% GST)
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div className="form-field">
                <label htmlFor="inq-name">Full Name</label>
                <input
                  id="inq-name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="inq-email">Email Address</label>
                <input
                  id="inq-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="inq-phone">Phone Number (10-digit mobile)</label>
                <input
                  id="inq-phone"
                  type="tel"
                  required
                  placeholder="9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="inq-bg">Academic / Professional Background</label>
                <select
                  id="inq-bg"
                  value={background}
                  onChange={(e) => setBackground(e.target.value)}
                >
                  <option>Engineering / IT / CS</option>
                  <option>Life Sciences / Pharmacy / Allied Health</option>
                  <option>Nursing / Medical / Hospital Administration</option>
                  <option>Mathematics / Statistics / Commerce</option>
                  <option>Working Healthcare / IT Professional</option>
                </select>
              </div>

              {!isDemo && (
                <div
                  className="form-field full"
                  style={{
                    background: '#f3faf5',
                    border: '1px solid #b6dfc4',
                    borderLeft: '4px solid #14833e',
                    padding: '13px 15px',
                    borderRadius: 4,
                    fontSize: '0.83rem',
                    color: '#1b3826',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, marginBottom: 4 }}>
                    <ShieldCheck size={16} color="#14833e" />
                    Pre-Registration Seat Booking (₹{INITIAL_REGISTRATION_FEE_INR}) • Cashfree + LMS
                  </div>
                  Complete your pre-registration by paying the minimum initial registration amount
                  of <strong>₹{INITIAL_REGISTRATION_FEE_INR}</strong> via Cashfree (adjusted toward
                  cohort admission; after verification you proceed to{' '}
                  <strong>academy.genquantaa.com</strong>).
                </div>
              )}

              {isDemo && (
                <div
                  className="form-field full"
                  style={{
                    background: 'var(--hbs-warm)',
                    border: '1px solid var(--hbs-border)',
                    padding: '12px 14px',
                    borderRadius: 3,
                    fontSize: '0.8rem',
                    color: 'var(--hbs-slate)',
                  }}
                >
                  <strong>Demo Session Details:</strong> Live Online on 12th Dec at 5:00 PM (IST),
                  No Fee to Attend. You can register directly on the{' '}
                  <a
                    href={DEMO_REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      color: 'var(--hbs-crimson)',
                      fontWeight: 700,
                      textDecoration: 'underline',
                    }}
                  >
                    official Google Registration Form
                  </a>
                  .
                </div>
              )}

              {paymentError && (
                <div
                  className="form-field full"
                  style={{
                    background: '#fdf2f4',
                    border: '1px solid #ecc6cc',
                    color: '#821424',
                    padding: '10px 14px',
                    borderRadius: 4,
                    fontSize: '0.82rem',
                  }}
                >
                  <strong>Payment Notice:</strong> {paymentError}
                </div>
              )}

              <div
                className="form-field full"
                style={{ marginTop: 4, display: 'flex', gap: 10, flexWrap: 'wrap' }}
              >
                {isDemo ? (
                  <a
                    href={DEMO_REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-crimson"
                  >
                    Open Official Demo Registration Form
                    <ExternalLink size={15} />
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-crimson"
                    disabled={paying}
                    onClick={handleCashfreePayment}
                  >
                    {paying ? <Loader2 size={16} /> : <CreditCard size={16} />}
                    {paying
                      ? 'Connecting to Cashfree...'
                      : `Pay ₹${INITIAL_REGISTRATION_FEE_INR} Screening Fee (Cashfree)`}
                  </button>
                )}

                <button type="submit" className="btn btn-whatsapp">
                  <MessageCircle size={15} />
                  {isDemo ? 'Also Notify via WhatsApp' : 'Send Inquiry on WhatsApp'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export function PaymentReturnModal({ orderId, onClose }) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);

  useEffect(() => {
    if (!orderId) return;
    let cancelled = false;

    fetch(`/api/verify-order?order_id=${encodeURIComponent(orderId)}`)
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'Could not verify payment.');
        if (!cancelled) setOrder(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err?.message || 'Verification failed.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [orderId]);

  if (!orderId) return null;

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Payment Verification">
      <div className="modal-panel" style={{ maxWidth: 560 }}>
        <div className="modal-header">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 2 }}>
              Cashfree Payment Verification
            </div>
            <h3 style={{ fontSize: '1.3rem' }}>Registration Payment Status</h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body" style={{ textAlign: 'center' }}>
          {loading ? (
            <div style={{ padding: '24px 0' }}>
              <Loader2 size={34} color="#a51c30" style={{ marginBottom: 10 }} />
              <p>Verifying payment for order <strong>{orderId}</strong>...</p>
            </div>
          ) : error ? (
            <div style={{ padding: '16px 0' }}>
              <AlertCircle size={38} color="#a51c30" style={{ marginBottom: 10 }} />
              <p style={{ color: '#821424', marginBottom: 16 }}>{error}</p>
              <a
                href={WHATSAPP_CONFIG.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
              >
                <MessageCircle size={15} /> Contact Support on WhatsApp
              </a>
            </div>
          ) : (
            <div style={{ padding: '12px 0' }}>
              {order?.paid ? (
                <CheckCircle2 size={46} color="#14833e" style={{ marginBottom: 10 }} />
              ) : (
                <AlertCircle size={46} color="#b4822c" style={{ marginBottom: 10 }} />
              )}
              <h4 style={{ fontSize: '1.25rem', marginBottom: 8 }}>
                {order?.paid ? 'Registration Payment Successful' : `Order Status: ${order?.order_status}`}
              </h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--hbs-slate)', marginBottom: 18 }}>
                Order ID: <strong>{order?.order_id}</strong> • Amount:{' '}
                <strong>₹{order?.order_amount} {order?.order_currency}</strong>
              </p>
              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                <a
                  href={LMS_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-crimson"
                >
                  Open Vitalis LMS ({LMS_PORTAL_URL.replace('https://', '').replace('/', '')})
                  <ExternalLink size={15} />
                </a>
                <button type="button" className="btn btn-outline-dark" onClick={onClose}>
                  Close
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function LeadCaptureModal({ mode, programmes, onClose }) {
  const isBrochure = mode === 'brochure';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [programmeTitle, setProgrammeTitle] = useState(programmes[0]?.title || '');
  const [consultType, setConsultType] = useState('In-Person Campus Visit (Hyderabad)');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  if (!mode) return null;

  const buildMailtoHref = () => {
    const subject = isBrochure
      ? `Course Brochure Request — ${name} (${programmeTitle})`
      : `Visit / Consultation Request — ${name} (${consultType})`;
    const body = [
      `Request Type: ${isBrochure ? 'Download Course Brochure' : 'Visit or Consult Us'}`,
      `Full Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Programme of Interest: ${programmeTitle}`,
      isBrochure ? '' : `Consultation Mode: ${consultType}`,
      notes ? `Message / Preferred Date: ${notes}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  const triggerBrochureDownload = () => {
    const link = document.createElement('a');
    link.href = BROCHURE_URL;
    link.download = 'VITALIS-Course-Brochure-2026-2027.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: isBrochure
            ? `VITALIS Brochure Download: ${name}`
            : `VITALIS Consultation / Visit Request: ${name}`,
          _template: 'table',
          _captcha: 'false',
          request_type: isBrochure ? 'Download Course Brochure' : 'Visit or Consult Us',
          full_name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          programme_of_interest: programmeTitle,
          consultation_mode: isBrochure ? 'N/A (Brochure Download)' : consultType,
          notes: notes.trim() || 'None provided',
        }),
      });
    } catch {
      // Do not block brochure download or confirmation if offline / blocked
    }

    if (isBrochure) {
      triggerBrochureDownload();
    }
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={isBrochure ? 'Download Course Brochure' : 'Visit or Consult Us'}
    >
      <div className="modal-panel" style={{ maxWidth: 620 }}>
        <div className="modal-header">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 2 }}>
              VITALIS Career Development • {CONTACT_EMAIL}
            </div>
            <h3 style={{ fontSize: '1.35rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              {isBrochure ? (
                <>
                  <Download size={19} color="#a51c30" /> Download Course Brochure (2026–2027)
                </>
              ) : (
                <>
                  <PhoneCall size={19} color="#a51c30" /> Visit Campus or Consult With Us
                </>
              )}
            </h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '16px 8px' }}>
              <CheckCircle2 size={46} color="#14833e" style={{ marginBottom: 10 }} />
              <h4 style={{ fontSize: '1.25rem', marginBottom: 8 }}>
                {isBrochure
                  ? 'Brochure Unlocked & Details Sent'
                  : 'Consultation Request Sent'}
              </h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--hbs-slate)', marginBottom: 18 }}>
                Thank you, <strong>{name}</strong>. Your request has been submitted to{' '}
                <strong>{CONTACT_EMAIL}</strong>.
                {isBrochure
                  ? ' Your brochure PDF download has started—if it did not start automatically, click below.'
                  : ' Our Hyderabad academic team will reach out shortly.'}
              </p>

              <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
                {isBrochure && (
                  <a
                    href={BROCHURE_URL}
                    download="VITALIS-Course-Brochure-2026-2027.pdf"
                    className="btn btn-crimson"
                  >
                    <Download size={15} /> Download Brochure PDF
                  </a>
                )}
                <a href={buildMailtoHref()} className="btn btn-outline-dark btn-sm">
                  <Mail size={15} /> Send via Email App
                </a>
                <a
                  href={WHATSAPP_CONFIG.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp btn-sm"
                >
                  <MessageCircle size={15} /> Chat on WhatsApp
                </a>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="form-grid">
              <div className="form-field">
                <label htmlFor="lead-name">Full Name</label>
                <input
                  id="lead-name"
                  type="text"
                  required
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="form-field">
                <label htmlFor="lead-phone">Phone Number</label>
                <input
                  id="lead-phone"
                  type="tel"
                  required
                  placeholder="+91 9XXXXXXXXX"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>

              <div className="form-field full">
                <label htmlFor="lead-email">Email Address</label>
                <input
                  id="lead-email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>

              <div className="form-field full">
                <label htmlFor="lead-prog">Programme of Interest</label>
                <select
                  id="lead-prog"
                  value={programmeTitle}
                  onChange={(e) => setProgrammeTitle(e.target.value)}
                >
                  {programmes.map((p) => (
                    <option key={p.id} value={p.title}>
                      0{p.id}. {p.title} ({p.durationDays} Days • {p.feeFormatted} + 18% GST)
                    </option>
                  ))}
                </select>
              </div>

              {!isBrochure && (
                <div className="form-field full">
                  <label htmlFor="lead-consult">Preferred Consultation / Visit Type</label>
                  <select
                    id="lead-consult"
                    value={consultType}
                    onChange={(e) => setConsultType(e.target.value)}
                  >
                    <option>In-Person Campus Visit (Hyderabad)</option>
                    <option>Live Video / Online Counseling</option>
                    <option>Phone Callback from Academic Advisor</option>
                  </select>
                </div>
              )}

              <div className="form-field full">
                <label htmlFor="lead-notes">
                  {isBrochure ? 'Questions / Academic Background (Optional)' : 'Preferred Date / Questions'}
                </label>
                <input
                  id="lead-notes"
                  type="text"
                  placeholder={
                    isBrochure
                      ? 'e.g., Looking for 90-day AI & ML cohort details'
                      : 'e.g., Would like to visit Hyderabad campus this Friday at 4 PM'
                  }
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                />
              </div>

              <div className="form-field full" style={{ marginTop: 4 }}>
                <button type="submit" className="btn btn-crimson" disabled={submitting}>
                  {submitting ? (
                    <>
                      <Loader2 size={16} /> Sending Details...
                    </>
                  ) : isBrochure ? (
                    <>
                      <Download size={16} /> Submit &amp; Download Course Brochure
                    </>
                  ) : (
                    <>
                      <PhoneCall size={16} /> Request Campus Visit / Consultation
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
