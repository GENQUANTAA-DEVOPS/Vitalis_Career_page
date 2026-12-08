import React, { useState } from 'react';
import { X, CheckCircle2, MessageCircle, ExternalLink } from 'lucide-react';
import { DEMO_REGISTRATION_URL } from '../data/curriculumData';

const WHATSAPP_NUMBER = '917036955133';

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
  const [submitted, setSubmitted] = useState(false);

  const isDemo = selectedId === 'demo';
  const chosen = isDemo
    ? {
        title: 'Live Demo Session on AI in Healthcare (12th Dec, 5:00 PM IST)',
        durationDays: 1,
        feeFormatted: 'No Fee to Attend',
      }
    : programmes.find((p) => String(p.id) === selectedId) || programmes[0];

  const buildWhatsAppUrl = () => {
    const feeLine = isDemo
      ? 'Live Online • No Fee to Attend'
      : `${chosen.durationDays} Days • ${chosen.feeFormatted} + 18% GST`;
    const lines = [
      '*VITALIS Career Development — Inquiry / Registration*',
      `*Track / Session:* ${chosen.title}`,
      `*Format / Tuition:* ${feeLine}`,
      `*Full Name:* ${name.trim()}`,
      `*Email:* ${email.trim()}`,
      `*Phone:* ${phone.trim()}`,
      `*Background:* ${background}`,
    ];
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
  };

  const whatsappUrl = submitted ? buildWhatsAppUrl() : '';

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = buildWhatsAppUrl();
    window.open(url, '_blank', 'noopener,noreferrer');
    setSubmitted(true);
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Admissions Inquiry">
      <div className="modal-panel" style={{ maxWidth: 640 }}>
        <div className="modal-header">
          <div>
            <div className="section-eyebrow" style={{ marginBottom: 2 }}>
              {isDemo ? 'Live Online Event • 12th Dec, 5:00 PM IST' : 'VITALIS Admissions • Hyderabad'}
            </div>
            <h3 style={{ fontSize: '1.35rem' }}>
              {isDemo
                ? 'Register for Demo Session on AI in Healthcare'
                : 'Request Detailed Syllabus & Cohort Dates'}
            </h3>
          </div>
          <button type="button" className="modal-close-btn" onClick={onClose} aria-label="Close">
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {submitted ? (
            <div style={{ textAlign: 'center', padding: '20px 10px' }}>
              <CheckCircle2 size={44} color="#115e67" style={{ marginBottom: 12 }} />
              <h4 style={{ fontSize: '1.25rem', marginBottom: 8 }}>
                {isDemo ? 'Demo Registration Confirmed' : 'Academic Inquiry Recorded'}
              </h4>
              <p style={{ fontSize: '0.92rem', color: 'var(--hbs-slate)', marginBottom: 18 }}>
                Thank you, <strong>{name}</strong>. Your details for{' '}
                <strong>{chosen.title}</strong> ({isDemo ? 'Live Online • No Fee to Attend' : `${chosen.durationDays} days • ${chosen.feeFormatted} + 18% GST`})
                have been prepared for VITALIS Admissions on WhatsApp (+91 7036955133).
              </p>
              <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-crimson"
                >
                  <MessageCircle size={16} />
                  Open WhatsApp (+91 7036955133)
                </a>
                <button type="button" className="btn btn-outline-dark" onClick={onClose}>
                  Return to Curriculum Catalog
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="form-grid">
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
                  {programmes.map((p) => (
                    <option key={p.id} value={String(p.id)}>
                      0{p.id}. {p.title} — {p.durationDays} Days ({p.feeFormatted} + 18% GST)
                    </option>
                  ))}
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
                <label htmlFor="inq-phone">Phone Number</label>
                <input
                  id="inq-phone"
                  type="tel"
                  required
                  placeholder="+91 9XXXXXXXXX"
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
                {isDemo ? (
                  <>
                    <strong>Demo Session Details:</strong> Live Online on 12th Dec at 5:00 PM
                    (IST), No Fee to Attend. You can also register directly on the{' '}
                    <a
                      href={DEMO_REGISTRATION_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: 'var(--hbs-crimson)', fontWeight: 700, textDecoration: 'underline' }}
                    >
                      official Google Registration Form
                    </a>
                    .
                  </>
                ) : (
                  <>
                    <strong>Transparency Notice:</strong> Classroom live training in Hyderabad (9
                    academic hours/day). Programme tuition shown ({chosen.feeFormatted} + 18% GST).
                    Placement assistance does not guarantee employment.
                  </>
                )}
              </div>

              <div className="form-field full" style={{ marginTop: 4, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                {isDemo && (
                  <a
                    href={DEMO_REGISTRATION_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-crimson"
                  >
                    Open Official Demo Registration Form
                    <ExternalLink size={15} />
                  </a>
                )}
                <button type="submit" className={isDemo ? 'btn btn-outline-dark' : 'btn btn-crimson'}>
                  {isDemo
                    ? 'Also Notify via WhatsApp'
                    : 'Submit Syllabus & Admissions Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
