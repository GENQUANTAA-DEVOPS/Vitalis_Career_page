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
  Award,
  Clock,
  Lock,
  Sparkles,
  Copy,
  Check,
  Share2,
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

const AGE_GROUPS = ['18–20', '21–25', '26–30', '31–40', '41–50', 'Above 50'];

const PROFESSION_OPTIONS = [
  'Healthcare / Clinical',
  'Medical / Nursing Student',
  'Pharma / Life Sciences',
  'Hospital Ops / HR',
  'IT / Software / Data',
  'Engineering / CS Student',
  'Researcher / Educator',
  'Corporate / Entrepreneur',
  'Job Seeker / Fresher',
  'Other',
];

const EARLY_BIRD_BONUSES = [
  {
    label: 'Bonus 01',
    title: 'Healthcare AI & Clinical Data ATS Kit',
    desc: 'ATS-verified clinical, hospital leadership & healthtech CV templates plus LinkedIn audit.',
    value: '₹5,000',
  },
  {
    label: 'Bonus 02',
    title: '1-on-1 Mock Interview & Career Roadmap',
    desc: 'Direct career counselling & mock screening session with VITALIS mentors at T-Hub, Hyderabad.',
    value: '₹4,000',
  },
  {
    label: 'Bonus 03',
    title: 'Clinical AI Prompts & Priority Referral Pass',
    desc: 'Healthcare AI prompt library plus fast-track referral into partner hospitals & CuraQuantis clinics.',
    value: '₹3,500',
  },
];

function ReferralUnlockCard({ orderId }) {
  const [copiedType, setCopiedType] = useState('');
  if (!orderId) return null;

  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://www.vitalisgenquantaa.com';
  const shareUrl = `${origin}/?ref=${encodeURIComponent(orderId)}`;
  const shareText = `I just reserved my seat at VITALIS-GENQUANTAA Healthcare AI & Career Academy! Use my referral code ${orderId} or link to apply: ${shareUrl}`;

  const copyValue = async (value, kind) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedType(kind);
      setTimeout(() => setCopiedType(''), 2200);
    } catch {
      // Fallback ignored if clipboard is restricted
    }
  };

  return (
    <div className="funnel-ref-note" style={{ textAlign: 'left', marginBottom: 18, flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
        <Sparkles size={17} color="#b4822c" style={{ flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Your Refer &amp; Earn Code is Active!</strong> Share your code or invite link below — earn{' '}
          <strong>₹1,000 tuition credit</strong> for every friend whose ₹{INITIAL_REGISTRATION_FEE_INR} booking is confirmed.
        </div>
      </div>

      <div
        style={{
          width: '100%',
          background: '#ffffff',
          border: '1px solid #e5d2a4',
          borderRadius: 5,
          padding: '9px 11px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
        }}
      >
        <code style={{ fontWeight: 800, fontSize: '0.88rem', color: '#101622' }}>{orderId}</code>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="chip-btn"
            onClick={() => copyValue(orderId, 'code')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            {copiedType === 'code' ? <Check size={13} color="#14833e" /> : <Copy size={13} />}
            {copiedType === 'code' ? 'Code Copied' : 'Copy Code'}
          </button>
          <button
            type="button"
            className="chip-btn"
            onClick={() => copyValue(shareUrl, 'link')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            {copiedType === 'link' ? <Check size={13} color="#14833e" /> : <Copy size={13} />}
            {copiedType === 'link' ? 'Link Copied' : 'Copy Invite Link'}
          </button>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="chip-btn active"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              background: '#14833e',
              borderColor: '#14833e',
            }}
          >
            <Share2 size={13} />
            Share on WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

export function InquiryModal({ programmes, initialProgramme, initialReferralCode = '', onClose }) {
  const isDemoInitial = initialProgramme === 'demo';
  const [selectedId, setSelectedId] = useState(
    isDemoInitial
      ? 'demo'
      : initialProgramme
        ? String(typeof initialProgramme === 'string' ? initialProgramme : initialProgramme.id)
        : String(programmes[0].id),
  );
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [ageGroup, setAgeGroup] = useState('21–25');
  const [profession, setProfession] = useState(PROFESSION_OPTIONS[0]);
  const [referralCode, setReferralCode] = useState(initialReferralCode || '');
  const [secondsLeft, setSecondsLeft] = useState(3 * 60);
  const [submittedWhatsApp, setSubmittedWhatsApp] = useState(false);
  const [paying, setPaying] = useState(false);
  const [paymentError, setPaymentError] = useState('');
  const [verifiedPayment, setVerifiedPayment] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minsText = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secsText = String(secondsLeft % 60).padStart(2, '0');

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
      `*Age Group:* ${ageGroup}`,
      `*Profession / Background:* ${profession}`,
    ];
    if (referralCode.trim()) {
      lines.push(`*Referral Code:* ${referralCode.trim()}`);
    }
    if (extraOrderId) {
      lines.push(`*Initial Registration Paid:* ₹${INITIAL_REGISTRATION_FEE_INR} (Order ID: ${extraOrderId})`);
    }
    return `https://wa.me/${WHATSAPP_CONFIG.numberRaw}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const notifyCareersEmail = (stage, extraOrder = {}) => {
    try {
      fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        keepalive: true,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `VITALIS ${stage}: ${name.trim()} (${chosen.title})`,
          _template: 'table',
          _captcha: 'false',
          submission_stage: stage,
          programme: chosen.title,
          full_name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          age_group: isDemo ? 'N/A (Demo)' : ageGroup,
          profession: isDemo ? 'N/A (Demo)' : profession,
          referral_code: referralCode.trim() || 'None',
          ...(extraOrder.order_id ? { cashfree_order_id: extraOrder.order_id } : {}),
          ...(extraOrder.order_status ? { payment_status: extraOrder.order_status } : {}),
        }),
      }).catch(() => {});
    } catch {
      // Non-blocking email forwarding
    }
  };

  const handleWhatsAppSubmit = (e) => {
    e.preventDefault();
    setPaymentError('');
    notifyCareersEmail(isDemo ? 'Demo Registration Inquiry' : 'Admissions Inquiry (WhatsApp)');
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
          background: profession,
          ageGroup,
          referralCode: referralCode.trim(),
          programmeId: chosen.id,
          programmeTitle: chosen.title,
        }),
      });

      const orderData = await orderRes.json();
      if (!orderRes.ok || !orderData.payment_session_id) {
        throw new Error(
          orderData.error ||
            'Payment gateway endpoint is unavailable in plain local Vite dev mode. Test on https://www.vitalisgenquantaa.com or with Azure Functions running locally.',
        );
      }

      notifyCareersEmail('Screening Checkout Initiated', {
        order_id: orderData.order_id,
        order_status: 'INITIATED',
      });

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

      notifyCareersEmail(
        verifyData.paid ? 'Screening Payment PAID' : 'Screening Payment Update',
        {
          order_id: verifyData.order_id,
          order_status: verifyData.order_status,
        },
      );

      setVerifiedPayment(verifyData);
    } catch (err) {
      setPaymentError(err?.message || 'Unable to initiate Cashfree checkout.');
    } finally {
      setPaying(false);
    }
  };

  if (isDemo) {
    return (
      <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Demo Registration">
        <div className="modal-panel" style={{ maxWidth: 620 }}>
          <div className="modal-header">
            <div>
              <div className="section-eyebrow" style={{ marginBottom: 2 }}>
                Live Online Event • 12th Dec, 5:00 PM IST
              </div>
              <h3 style={{ fontSize: '1.3rem' }}>
                Register for Demo Session on AI in Healthcare
              </h3>
            </div>
            <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
              <X size={18} />
            </button>
          </div>
          <div className="modal-body">
            {submittedWhatsApp ? (
              <div style={{ textAlign: 'center', padding: '18px 10px' }}>
                <CheckCircle2 size={44} color="#115e67" style={{ marginBottom: 12 }} />
                <h4 style={{ fontSize: '1.25rem', marginBottom: 8 }}>Demo Inquiry Prepared</h4>
                <p style={{ fontSize: '0.92rem', color: 'var(--hbs-slate)', marginBottom: 18 }}>
                  Thank you, <strong>{name}</strong>. Your details for{' '}
                  <strong>{chosen.title}</strong> have been prepared on WhatsApp (
                  {WHATSAPP_CONFIG.numberDisplay}).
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
                    Return to Page
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleWhatsAppSubmit} className="form-grid">
                <div className="form-field full">
                  <label htmlFor="demo-name">Full Name</label>
                  <input
                    id="demo-name"
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="demo-email">Email Address</label>
                  <input
                    id="demo-email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="demo-phone">WhatsApp Number</label>
                  <input
                    id="demo-phone"
                    type="tel"
                    required
                    placeholder="9876543210"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                </div>
                <div
                  className="form-field full"
                  style={{
                    background: 'var(--hbs-warm)',
                    border: '1px solid var(--hbs-border)',
                    padding: '12px 14px',
                    borderRadius: 4,
                    fontSize: '0.82rem',
                    color: 'var(--hbs-slate)',
                  }}
                >
                  <strong>Demo Session Details:</strong> Live Online on 12th Dec at 5:00 PM (IST),
                  No Fee to Attend.
                </div>
                <div className="form-field full" style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <a
                    href={DEMO_REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-crimson"
                  >
                    Open Official Demo Registration Form
                    <ExternalLink size={15} />
                  </a>
                  <button type="submit" className="btn btn-whatsapp">
                    <MessageCircle size={15} />
                    Notify via WhatsApp
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="funnel-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Apply Now Seat Reservation"
    >
      <div className="funnel-topbar">
        <div className="funnel-topbar-inner">
          <div className="funnel-topbar-text">
            CONGRATS! YOU ARE JUST ONE STEP AWAY FROM MASTERING HEALTHCARE AI
          </div>
          <button
            type="button"
            className="funnel-close-btn"
            onClick={onClose}
            aria-label="Close registration page"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div className="funnel-main">
        {verifiedPayment ? (
          <div className="funnel-card" style={{ maxWidth: 540, padding: '28px 24px', textAlign: 'center' }}>
            {verifiedPayment.paid ? (
              <CheckCircle2 size={48} color="#14833e" style={{ margin: '0 auto 12px' }} />
            ) : (
              <AlertCircle size={48} color="#b4822c" style={{ margin: '0 auto 12px' }} />
            )}
            <h3 style={{ fontSize: '1.35rem', marginBottom: 8 }}>
              {verifiedPayment.paid
                ? 'Seat Reserved & Payment Verified!'
                : `Payment Status: ${verifiedPayment.order_status}`}
            </h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--hbs-slate)', marginBottom: 14 }}>
              Order ID: <strong>{verifiedPayment.order_id}</strong> • Amount:{' '}
              <strong>
                ₹{verifiedPayment.order_amount} {verifiedPayment.order_currency}
              </strong>
              <br />
              Programme: <strong>{chosen.title}</strong>
            </p>
            {verifiedPayment.paid && <ReferralUnlockCard orderId={verifiedPayment.order_id} />}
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
          <div className="funnel-card" style={{ maxWidth: 520, padding: '28px 24px', textAlign: 'center' }}>
            <CheckCircle2 size={44} color="#115e67" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ fontSize: '1.25rem', marginBottom: 8 }}>Academic Inquiry Recorded</h3>
            <p style={{ fontSize: '0.92rem', color: 'var(--hbs-slate)', marginBottom: 18 }}>
              Thank you, <strong>{name}</strong>. Your details for{' '}
              <strong>{chosen.title}</strong> have been prepared on WhatsApp (
              {WHATSAPP_CONFIG.numberDisplay}).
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
                Return to Website
              </button>
            </div>
          </div>
        ) : (
          <>
            <h2 className="funnel-pay-headline">
              Simply Pay <span className="funnel-strike">₹2,500</span>{' '}
              <span className="funnel-red">₹{INITIAL_REGISTRATION_FEE_INR} Screening Fee</span>{' '}
              and Get Started
            </h2>
            <p className="funnel-timer-sub">Time is running out. Reserve your seat now!</p>
            <div className="funnel-green-timer" aria-label="3 minute countdown timer">
              <Clock size={18} />
              <span>{minsText}:{secsText}</span>
            </div>

            <div className="funnel-card">
              <div className="funnel-card-cap">
                <img
                  src="/images/vitalis-logo.jpg"
                  alt="VITALIS — HR, Placement, Career Development"
                  className="funnel-card-logo"
                />
                <div className="funnel-card-eyebrow">VITALIS-GENQUANTAA • T-Hub, Hyderabad</div>
                <div className="funnel-card-sub">Admissions Screening &amp; Seat Reservation</div>
              </div>

              <form onSubmit={handleWhatsAppSubmit} className="funnel-card-body">
                <div className="funnel-field">
                  <label htmlFor="inq-prog">
                    Programme of Interest<span className="funnel-req">*</span>
                  </label>
                  <select
                    id="inq-prog"
                    value={selectedId}
                    onChange={(e) => setSelectedId(e.target.value)}
                  >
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

                <div className="funnel-field">
                  <label htmlFor="inq-name">
                    Full Name<span className="funnel-req">*</span>
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    required
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                <div className="funnel-field">
                  <label htmlFor="inq-email">
                    Email Address<span className="funnel-req">*</span>
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    required
                    placeholder="example@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>

                <div className="funnel-field">
                  <label htmlFor="inq-phone">
                    Mobile Number (WhatsApp Number)<span className="funnel-req">*</span>
                  </label>
                  <div className="funnel-phone-row">
                    <span className="funnel-phone-prefix">🇮🇳 +91</span>
                    <input
                      id="inq-phone"
                      type="tel"
                      required
                      placeholder="9876543210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                    />
                  </div>
                </div>

                <div className="funnel-field">
                  <label>
                    Select your age group<span className="funnel-req">*</span>
                  </label>
                  <div className="chip-group" role="group" aria-label="Select your age group">
                    {AGE_GROUPS.map((age) => (
                      <button
                        key={age}
                        type="button"
                        className={`chip-btn ${ageGroup === age ? 'active' : ''}`}
                        onClick={() => setAgeGroup(age)}
                      >
                        {age}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="funnel-field">
                  <label>
                    Select your profession<span className="funnel-req">*</span>
                  </label>
                  <div className="chip-group" role="group" aria-label="Select your profession">
                    {PROFESSION_OPTIONS.map((prof) => (
                      <button
                        key={prof}
                        type="button"
                        className={`chip-btn ${profession === prof ? 'active' : ''}`}
                        onClick={() => setProfession(prof)}
                      >
                        {prof}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="funnel-field">
                  <label htmlFor="inq-referral">Referral Code (Optional)</label>
                  <input
                    id="inq-referral"
                    type="text"
                    placeholder="Enter peer / ambassador referral code"
                    value={referralCode}
                    onChange={(e) => setReferralCode(e.target.value)}
                  />
                </div>

                <div className="funnel-ref-note">
                  <Sparkles size={15} color="#b4822c" style={{ flexShrink: 0, marginTop: 2 }} />
                  <span>
                    <strong>Refer &amp; Earn:</strong> Unlock <strong>₹1,000 tuition credit</strong>{' '}
                    for every friend who joins with your Order ID!
                  </span>
                </div>

                {paymentError && (
                  <div
                    style={{
                      background: '#fdf2f4',
                      border: '1px solid #ecc6cc',
                      color: '#821424',
                      padding: '10px 12px',
                      borderRadius: 6,
                      fontSize: '0.8rem',
                    }}
                  >
                    <strong>Payment Notice:</strong> {paymentError}
                  </div>
                )}

                <div className="funnel-policy-note">
                  You will get updates on your WhatsApp • By proceeding you agree to{' '}
                  <strong>VITALIS-GENQUANTAA</strong> Enrollment Guidelines &amp; Privacy Policy.
                </div>

                <button
                  type="button"
                  className="btn btn-crimson"
                  style={{ width: '100%', padding: '12px 18px', fontSize: '0.94rem' }}
                  disabled={paying}
                  onClick={handleCashfreePayment}
                >
                  {paying ? <Loader2 size={16} /> : <CreditCard size={16} />}
                  {paying
                    ? 'Connecting to Cashfree...'
                    : `Pay ₹${INITIAL_REGISTRATION_FEE_INR} & Reserve Seat →`}
                </button>

                <button
                  type="submit"
                  className="btn btn-whatsapp"
                  style={{ width: '100%' }}
                >
                  <MessageCircle size={15} />
                  Send Inquiry on WhatsApp
                </button>
              </form>
            </div>

            <div className="funnel-bonus-section">
              <div className="funnel-bonus-eyebrow">Early-Bird Career Advantage</div>
              <h3 className="funnel-bonus-heading">
                Register Before Deadline to Unlock Bonuses Worth ₹12,500
              </h3>

              <div className="funnel-bonus-grid">
                {EARLY_BIRD_BONUSES.map((b) => (
                  <div key={b.label} className="funnel-bonus-card">
                    <span className="funnel-bonus-pill">{b.label}</span>
                    <div className="funnel-bonus-title">{b.title}</div>
                    <p className="funnel-bonus-desc">{b.desc}</p>
                    <div className="funnel-bonus-value">Worth {b.value} • Included Free</div>
                  </div>
                ))}
              </div>

              <p className="funnel-cert-line">
                <Award size={17} color="#a51c30" style={{ flexShrink: 0 }} />
                <span>
                  Includes an industry-recognized <strong>VITALIS-GENQUANTAA Completion Certificate</strong>, LMS Portal Access &amp; Placement Support.
                </span>
              </p>
            </div>
          </>
        )}
      </div>

      <div className="funnel-trust-band">
        <div className="funnel-trust-grid">
          <div className="funnel-trust-col">
            <ShieldCheck size={26} color="#0f626c" />
            <strong>Your Data is Safe With Us</strong>
            <span>Strict student &amp; applicant privacy protection</span>
          </div>
          <div className="funnel-trust-col">
            <Award size={26} color="#b4822c" />
            <strong>Verified Career Support</strong>
            <span>T-Hub mentor screening &amp; placement guidance</span>
          </div>
          <div className="funnel-trust-col">
            <CheckCircle2 size={26} color="#a51c30" />
            <strong>100% Tuition Adjustable</strong>
            <span>₹{INITIAL_REGISTRATION_FEE_INR} credited toward cohort fee</span>
          </div>
          <div className="funnel-trust-col">
            <Lock size={26} color="#0f626c" />
            <strong>100% Secure Checkout</strong>
            <span>Processed via Cashfree; card/UPI details never stored</span>
          </div>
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
              {order?.paid && <ReferralUnlockCard orderId={order.order_id} />}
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
  const [consultType, setConsultType] = useState(
    'In-Person Campus Visit (The Pharma Patashala, Miyapur, Hyderabad)',
  );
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
                    <option>In-Person Campus Visit (The Pharma Patashala, Miyapur, Hyderabad)</option>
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
