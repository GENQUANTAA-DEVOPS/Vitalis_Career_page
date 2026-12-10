import React, { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  CheckCircle2,
  ArrowRight,
  Compass,
  Target,
  Mail,
  Phone,
  MapPin,
  Globe,
  MessageCircle,
  Loader2,
  Building2,
} from 'lucide-react';
import {
  CORPORATE_INFO,
  WHO_WE_ARE,
  SERVICES_LIST,
  WHY_CHOOSE_US,
  OUR_APPROACH,
  VISION_MISSION,
} from '../data/corporateData';
import { WHATSAPP_CONFIG, CONTACT_EMAIL } from '../data/curriculumData';
import ToolsShowcase from '../components/ToolsShowcase';
import { ScrollReveal } from '../components/ScrollReveal';

export function AboutPage({ onOpenLead }) {
  return (
    <main>
      <section className="corp-page-banner">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#f4d38a' }}>
            About {CORPORATE_INFO.brand}
          </div>
          <h1 className="hero-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.8rem)' }}>
            {WHO_WE_ARE.heading}
          </h1>
          <p className="hero-lead" style={{ marginBottom: 0 }}>
            {CORPORATE_INFO.brandPromise}
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="corp-who-grid">
            <div>
              <div className="section-eyebrow">{WHO_WE_ARE.eyebrow}</div>
              <h2 className="section-title">Integrated Healthcare HR, Recruitment &amp; Tech</h2>
              <div className="corp-who-copy">
                {WHO_WE_ARE.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div style={{ marginTop: 22, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/academy" className="btn btn-crimson">
                  Explore Career Academy <ArrowRight size={16} />
                </Link>
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  onClick={() => onOpenLead('consult')}
                >
                  Visit or Consult Us
                </button>
              </div>
            </div>

            <div className="editorial-photo-frame">
              <img
                src="/images/why-choose-vitalis.jpg"
                alt="Why Choose Vitalis Career Development"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section section-stone">
        <div className="container">
          <div className="detail-two-col">
            <div className="corp-vm-card">
              <div className="corp-vm-badge">
                <Compass size={17} /> Our Vision
              </div>
              <p className="corp-vm-text">{VISION_MISSION.vision}</p>
            </div>
            <div className="corp-vm-card corp-vm-mission">
              <div className="corp-vm-badge" style={{ color: '#0f626c' }}>
                <Target size={17} /> Our Mission
              </div>
              <p className="corp-vm-text">{VISION_MISSION.mission}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Our 5-Stage Methodology</div>
            <h2 className="section-title">From Workforce Discovery to Long-Term Growth</h2>
          </div>
          <div className="corp-approach-grid">
            {OUR_APPROACH.map((item) => (
              <div key={item.title} className="corp-approach-card">
                <div className="corp-approach-step">{item.step}</div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: 6 }}>{item.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--hbs-slate)' }}>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export function ServiceDetailPage({ onOpenInquiry, onOpenLead }) {
  const { slug } = useParams();
  const service =
    SERVICES_LIST.find((s) => s.id === slug) || SERVICES_LIST[0];

  return (
    <main>
      <section className="corp-page-banner">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#f4d38a' }}>
            VITALIS-GENQUANTAA Solutions
          </div>
          <h1 className="hero-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.8rem)' }}>
            {service.title}
          </h1>
          <p className="hero-lead">{service.summary}</p>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <Link to="/employers" className="btn btn-crimson">
              Partner With Us <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              className="btn btn-outline-light"
              onClick={() => onOpenLead('consult')}
            >
              Consult With Our Team
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Core Capabilities</div>
            <h2 className="section-title">Deliverables &amp; Engagement Scope</h2>
          </div>

          <div className="corp-three-grid" style={{ marginBottom: 32 }}>
            {service.items.map((item, idx) => (
              <ScrollReveal key={item} variant="up" delay={idx * 60} className="corp-why-card">
                <div className="corp-why-num">0{idx + 1}</div>
                <div>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: 4 }}>{item}</h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--hbs-slate)' }}>
                    Delivered with domain oversight, compliance transparency, and measurable SLA
                    alignment across healthcare and enterprise teams.
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {service.id === 'healthcare-recruitment' && (
            <div className="corp-highlight-box">
              <div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: 6 }}>
                  Looking for Open Clinical, Nursing, Ops, or Healthcare AI Positions?
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--hbs-slate)' }}>
                  Browse active roles across CuraQuantis AI Clinics and partner multispecialty
                  hospitals in our live Careers Portal.
                </p>
              </div>
              <Link to="/careers" className="btn btn-crimson">
                Explore Open Careers <ArrowRight size={16} />
              </Link>
            </div>
          )}

          {service.id === 'hr' && (
            <div className="corp-highlight-box">
              <div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: 6 }}>
                  Why Organizations Choose VITALIS-GENQUANTAA HR Outsourcing
                </h3>
                <p style={{ fontSize: '0.92rem', color: 'var(--hbs-slate)' }}>
                  {WHY_CHOOSE_US[0].description} {WHY_CHOOSE_US[1].description}
                </p>
              </div>
              <Link to="/employers" className="btn btn-crimson">
                Request HR Proposal <ArrowRight size={16} />
              </Link>
            </div>
          )}
        </div>
      </section>

      {service.id === 'ai-it' && (
        <>
          <ToolsShowcase />
          <section className="section section-stone">
            <div className="container">
              <div className="corp-highlight-box" style={{ background: '#ffffff' }}>
                <div>
                  <h3 style={{ fontSize: '1.3rem', marginBottom: 6 }}>
                    Upskill Your Teams via VITALIS Career Development Academy
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--hbs-slate)' }}>
                    Explore 9 intensive live classroom programmes covering Healthcare AI, Data
                    Science, EHR/FHIR, Medical IoT, and Cloud Cybersecurity.
                  </p>
                </div>
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                  <Link to="/academy" className="btn btn-outline-dark">
                    Explore 9 Programmes
                  </Link>
                  <button
                    type="button"
                    className="btn btn-crimson"
                    onClick={() => onOpenInquiry(null)}
                  >
                    Apply Now: Pay Screening Fee
                  </button>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </main>
  );
}

function CorporateEnquiryForm({ title, eyebrow, modeLabel, fieldsConfig }) {
  const [name, setName] = useState('');
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [interest, setInterest] = useState(fieldsConfig.options[0]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch(`https://formsubmit.co/ajax/${CONTACT_EMAIL}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          _subject: `VITALIS-GENQUANTAA ${modeLabel}: ${name}`,
          _template: 'table',
          _captcha: 'false',
          inquiry_type: modeLabel,
          full_name: name.trim(),
          organization: organization.trim() || 'Individual',
          email: email.trim(),
          phone: phone.trim(),
          focus_area: interest,
          message: message.trim() || 'None provided',
        }),
      });
    } catch {
      // Allow graceful confirmation with fallback channels
    }
    setSubmitting(false);
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="qa-card" style={{ textAlign: 'center', padding: '36px 24px' }}>
        <CheckCircle2 size={44} color="#14833e" style={{ margin: '0 auto 12px' }} />
        <h3 style={{ borderBottom: 'none', justifyContent: 'center', marginBottom: 8 }}>
          {modeLabel} Submitted
        </h3>
        <p style={{ fontSize: '0.92rem', color: 'var(--hbs-slate)', marginBottom: 20 }}>
          Thank you, <strong>{name}</strong>. Your inquiry has been routed to{' '}
          <strong>{CONTACT_EMAIL}</strong> ({CORPORATE_INFO.contact.email}). You can also connect
          instantly via WhatsApp.
        </p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a
            href={WHATSAPP_CONFIG.chatUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp btn-sm"
          >
            <MessageCircle size={15} /> Chat on WhatsApp ({CORPORATE_INFO.contact.phoneDisplay})
          </a>
          <button type="button" className="btn btn-outline-dark btn-sm" onClick={() => setSubmitted(false)}>
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="qa-card">
      <div className="section-eyebrow">{eyebrow}</div>
      <h3 style={{ marginBottom: 18 }}>{title}</h3>
      <form onSubmit={handleSubmit} className="form-grid">
        <div className="form-field">
          <label htmlFor="corp-name">Full Name</label>
          <input
            id="corp-name"
            type="text"
            required
            placeholder="Your full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="corp-org">{fieldsConfig.orgLabel}</label>
          <input
            id="corp-org"
            type="text"
            placeholder={fieldsConfig.orgPlaceholder}
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="corp-email">Business / Personal Email</label>
          <input
            id="corp-email"
            type="email"
            required
            placeholder="you@organization.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form-field">
          <label htmlFor="corp-phone">Phone / WhatsApp Number</label>
          <input
            id="corp-phone"
            type="tel"
            required
            placeholder="+91 9XXXXXXXXX"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
          />
        </div>
        <div className="form-field full">
          <label htmlFor="corp-interest">{fieldsConfig.selectLabel}</label>
          <select
            id="corp-interest"
            value={interest}
            onChange={(e) => setInterest(e.target.value)}
          >
            {fieldsConfig.options.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
        <div className="form-field full">
          <label htmlFor="corp-msg">Requirement Details / Message</label>
          <input
            id="corp-msg"
            type="text"
            placeholder={fieldsConfig.msgPlaceholder}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
        </div>
        <div className="form-field full">
          <button type="submit" className="btn btn-crimson" disabled={submitting}>
            {submitting ? <Loader2 size={16} /> : <ArrowRight size={16} />}
            {submitting ? 'Submitting...' : fieldsConfig.submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
}

export function EmployersPage() {
  return (
    <main>
      <section className="corp-page-banner">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#f4d38a' }}>
            Employer Partnerships &amp; Workforce Solutions
          </div>
          <h1 className="hero-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.8rem)' }}>
            Partner With VITALIS-GENQUANTAA
          </h1>
          <p className="hero-lead" style={{ marginBottom: 0 }}>
            Build your hospital, clinical, diagnostic, or technology workforce with qualified talent
            and end-to-end HR operations.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="corp-who-grid">
            <div>
              <div className="section-eyebrow">For Hospitals, Clinics &amp; Enterprises</div>
              <h2 className="section-title">Dedicated Hiring &amp; HR Support</h2>
              <p className="section-desc" style={{ marginBottom: 20 }}>
                Whether hiring doctors, nursing teams, allied health staff, hospital administrators,
                or healthcare AI engineers—or outsourcing payroll and HR operations—share your
                requirements below.
              </p>

              <div style={{ display: 'grid', gap: 12 }}>
                {[
                  'Verified Clinical & Non-Medical Talent Pipelines',
                  'End-to-End HR Consulting, Payroll & Compliance Operations',
                  'Dedicated Recruiter Console (/careers/admin) & AI Calling Screen',
                ].map((pt) => (
                  <div key={pt} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <CheckCircle2 size={18} color="#14833e" />
                    <span style={{ fontWeight: 600, fontSize: '0.94rem' }}>{pt}</span>
                  </div>
                ))}
              </div>

              <div style={{ marginTop: 22 }}>
                <Link to="/careers/admin" className="btn btn-outline-dark btn-sm">
                  <Building2 size={15} /> Open Recruiter Admin Console
                </Link>
              </div>
            </div>

            <CorporateEnquiryForm
              eyebrow="Employer Registration"
              title="Submit Hiring or HR Requirement"
              modeLabel="Employer Partnership Request"
              fieldsConfig={{
                orgLabel: 'Hospital / Organization Name',
                orgPlaceholder: 'e.g., Apollo / Yashoda / Tech Enterprise',
                selectLabel: 'Primary Requirement',
                options: [
                  'Healthcare Recruitment (Doctors, Nurses, Allied Health)',
                  'Hospital Administration & Operations Staffing',
                  'End-to-End HR Consulting, Payroll & Outsourcing',
                  'Healthcare AI & IT Staffing / Technology Consulting',
                  'Hire VITALIS Academy Trained Graduates',
                ],
                msgPlaceholder: 'Number of roles, location, timeline, or HR scope...',
                submitLabel: 'Submit Employer Partnership Request',
              }}
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export function ContactPage() {
  return (
    <main>
      <section className="corp-page-banner">
        <div className="container">
          <div className="section-eyebrow" style={{ color: '#f4d38a' }}>
            Get in Touch
          </div>
          <h1 className="hero-title" style={{ fontSize: 'clamp(2rem, 3.2vw, 2.8rem)' }}>
            Let’s Build Better Healthcare Workforces Together.
          </h1>
          <p className="hero-lead" style={{ marginBottom: 0 }}>
            Connect with VITALIS-GENQUANTAA at T-Hub, Hyderabad for recruitment partnerships, HR
            solutions, academy admissions, or technology consulting.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="corp-who-grid">
            <div style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
              <div className="corp-contact-cards" style={{ gridTemplateColumns: '1fr' }}>
                <a href={`mailto:${CORPORATE_INFO.contact.email}`} className="corp-contact-tile">
                  <Mail size={20} color="#a51c30" />
                  <div>
                    <div className="corp-ct-label">Business Email</div>
                    <div className="corp-ct-val">{CORPORATE_INFO.contact.email}</div>
                  </div>
                </a>
                <a
                  href={WHATSAPP_CONFIG.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="corp-contact-tile"
                >
                  <Phone size={20} color="#14833e" />
                  <div>
                    <div className="corp-ct-label">Phone &amp; WhatsApp Support</div>
                    <div className="corp-ct-val">{CORPORATE_INFO.contact.phoneDisplay}</div>
                  </div>
                </a>
                <div className="corp-contact-tile">
                  <MapPin size={20} color="#0f626c" />
                  <div>
                    <div className="corp-ct-label">Office Address</div>
                    <div className="corp-ct-val">{CORPORATE_INFO.contact.location}</div>
                  </div>
                </div>
                <a
                  href={`https://${CORPORATE_INFO.contact.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="corp-contact-tile"
                >
                  <Globe size={20} color="#192436" />
                  <div>
                    <div className="corp-ct-label">Website</div>
                    <div className="corp-ct-val">{CORPORATE_INFO.contact.website}</div>
                  </div>
                </a>
              </div>
            </div>

            <CorporateEnquiryForm
              eyebrow="Send a Message"
              title="General & Business Enquiry"
              modeLabel="Website Contact Enquiry"
              fieldsConfig={{
                orgLabel: 'Organization / Current Role',
                orgPlaceholder: 'Optional',
                selectLabel: 'Enquiry Department',
                options: [
                  'End-to-End HR Services',
                  'Healthcare Recruitment & Staffing',
                  'Career Development Academy Admissions',
                  'AI & IT Solutions',
                  'Employer / Hospital Partnership',
                ],
                msgPlaceholder: 'How can VITALIS-GENQUANTAA help you?',
                submitLabel: 'Send Enquiry',
              }}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
