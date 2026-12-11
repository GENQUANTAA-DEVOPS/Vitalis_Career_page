import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Stethoscope,
  GraduationCap,
  Building2,
  UserCheck,
  Users,
  Laptop,
  CheckCircle2,
  Target,
  Compass,
  Mail,
  Phone,
  MapPin,
  Globe,
  MessageCircle,
  Microscope,
  Award,
  Quote,
} from 'lucide-react';
import {
  CORPORATE_INFO,
  WHO_WE_ARE,
  SERVICES_LIST,
  WHO_WE_SERVE,
  WHY_CHOOSE_US,
  OUR_APPROACH,
  VISION_MISSION,
  NETWORK_CARDS,
  CAMPUS_FACILITIES,
  ACCREDITATION_METRICS,
  TESTIMONIAL_CARDS,
  TRAINING_CAMPUS_SPACES,
  LAB_EQUIPMENTS,
} from '../data/corporateData';
import { WHATSAPP_CONFIG, BEGINNER_COURSES } from '../data/curriculumData';
import { ScrollReveal } from '../components/ScrollReveal';
import {
  HomeBatchFunnelModal,
  FloatingBatchFunnelCard,
} from '../components/DemoPopupWidgets';

const SERVICE_ICONS = {
  'healthcare-recruitment': <Stethoscope size={22} />,
  'career-development': <GraduationCap size={22} />,
};

const SERVE_ICONS = [
  <Building2 size={22} key="org" />,
  <Stethoscope size={22} key="doc" />,
  <GraduationCap size={22} key="stu" />,
  <Laptop size={22} key="corp" />,
];

export default function HomePage({ onOpenInquiry, onOpenLead }) {
  const [showBatchPopup, setShowBatchPopup] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowBatchPopup(true);
    }, 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <main>
      <HomeBatchFunnelModal
        isOpen={showBatchPopup}
        onClose={() => setShowBatchPopup(false)}
        onApplyNow={() => onOpenInquiry(BEGINNER_COURSES[0])}
      />
      <FloatingBatchFunnelCard onApplyNow={() => onOpenInquiry(BEGINNER_COURSES[0])} />
      {/* Corporate Hero */}
      <section className="hero-section corp-home-hero">
        <div className="hero-bg-layer" aria-hidden="true">
          <img src="/images/hero-medtech.jpg" alt="" className="hero-bg-image" />
          <div className="hero-bg-scrim" />
        </div>

        <div className="container">
          <div className="corp-hero-grid animate-in">
            <div>
              <div className="hero-eyebrow">
                <span className="hero-eyebrow-rule" aria-hidden="true" />
                {CORPORATE_INFO.brand} • {CORPORATE_INFO.taglineBanner}
              </div>

              <h1 className="hero-title">{CORPORATE_INFO.heroHeadline}</h1>
              <p className="corp-hero-subline">{CORPORATE_INFO.heroSubheadline}</p>
              <p className="hero-lead">{CORPORATE_INFO.heroLead}</p>

              <div className="hero-cta-row">
                <Link to="/academy" className="btn btn-crimson">
                  Explore Career Academy
                  <ArrowRight size={16} />
                </Link>
                <Link to="/careers" className="btn btn-outline-light">
                  Explore Open Careers
                </Link>
                <Link
                  to="/services/healthcare-recruitment#employer-registration"
                  className="btn btn-outline-light"
                >
                  Partner With Us
                </Link>
                <a
                  href={WHATSAPP_CONFIG.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={16} />
                  WhatsApp ({CORPORATE_INFO.contact.phoneDisplay})
                </a>
              </div>

              <div className="corp-pillars-strip">
                {CORPORATE_INFO.pillarsBadges.map((b) => (
                  <span key={b} className="corp-pillar-badge">
                    <CheckCircle2 size={14} color="#f4d38a" />
                    {b}
                  </span>
                ))}
              </div>
            </div>

            <aside className="hero-credential-panel" aria-label="VITALIS-GENQUANTAA Integrated Divisions">
              <div className="hero-panel-top">
                <div className="hero-panel-label">Integrated Platform</div>
                <span className="hero-live-pill">T-Hub • Hyderabad</span>
              </div>
              <h2 className="hero-panel-heading">Explore Our Ecosystem</h2>
              <div className="hero-panel-tracks">
                <Link to="/academy" className="track-summary-box" style={{ display: 'block' }}>
                  <div className="track-summary-top">
                    <span className="track-summary-title">VITALIS Academy</span>
                    <span className="track-summary-hours">9 Programmes →</span>
                  </div>
                  <p className="track-summary-sub">
                    90-day &amp; 45-day Healthcare AI, Data, EHR, IoT &amp; Cloud cohorts.
                  </p>
                </Link>
                <Link to="/careers" className="track-summary-box" style={{ display: 'block' }}>
                  <div className="track-summary-top">
                    <span className="track-summary-title">Healthcare Careers Portal</span>
                    <span className="track-summary-hours">Live Roles →</span>
                  </div>
                  <p className="track-summary-sub">
                    Doctors, nurses, allied health, hospital ops &amp; healthcare AI jobs.
                  </p>
                </Link>
                <Link
                  to="/services/healthcare-recruitment#employer-registration"
                  className="track-summary-box"
                  style={{ display: 'block' }}
                >
                  <div className="track-summary-top">
                    <span className="track-summary-title">Recruitment &amp; HR Solutions</span>
                    <span className="track-summary-hours">Employers →</span>
                  </div>
                  <p className="track-summary-sub">
                    Hospital clinical staffing, employer registration &amp; end-to-end HR operations.
                  </p>
                </Link>
              </div>
              <div className="hero-panel-footnote">
                {CORPORATE_INFO.brandPromise}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 1. Who We Are */}
      <section className="section">
        <div className="container">
          <div className="corp-who-grid">
            <ScrollReveal variant="left">
              <div className="section-eyebrow">{WHO_WE_ARE.eyebrow}</div>
              <h2 className="section-title">{WHO_WE_ARE.heading}</h2>
              <div className="corp-who-copy">
                {WHO_WE_ARE.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div style={{ marginTop: 24, display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/about" className="btn btn-outline-dark btn-sm">
                  More About VITALIS-GENQUANTAA <ArrowRight size={14} />
                </Link>
                <button
                  type="button"
                  className="btn btn-crimson btn-sm"
                  onClick={() => onOpenLead('consult')}
                >
                  Schedule a Consultation
                </button>
              </div>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={80}>
              <div className="editorial-photo-frame">
                <img
                  src="/images/classroom-immersion.jpg"
                  alt="Healthcare workforce training and technical collaboration"
                  style={{ minHeight: 350 }}
                />
                <div className="photo-caption-pill">
                  <strong>VITALIS-GENQUANTAA Ecosystem</strong>
                  Strengthening hospitals, healthcare professionals, and digital health careers
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 2. Our Services */}
      <section className="section section-stone">
        <div className="container">
          <ScrollReveal className="section-header">
            <div className="section-eyebrow">2. Our Services</div>
            <h2 className="section-title">Integrated Workforce &amp; Technology Pillars</h2>
            <p className="section-desc">
              Two specialized divisions operating under one roof to empower healthcare
              organizations, clinical professionals, and career aspirants.
            </p>
          </ScrollReveal>

          <div className="corp-services-grid">
            {SERVICES_LIST.map((srv, idx) => (
              <ScrollReveal
                key={srv.id}
                variant="up"
                delay={(idx % 2) * 80}
                className="corp-service-card"
              >
                <div className="corp-service-head">
                  <div className="corp-service-icon">{SERVICE_ICONS[srv.id]}</div>
                  <h3 className="corp-service-title">{srv.title}</h3>
                </div>
                <p className="corp-service-summary">{srv.summary}</p>
                <ul className="corp-service-list">
                  {srv.items.map((item) => (
                    <li key={item}>
                      <CheckCircle2 size={15} color="#0f626c" style={{ flexShrink: 0, marginTop: 3 }} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to={srv.route} className="corp-service-link">
                  {srv.ctaLabel} <ArrowRight size={15} />
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Who We Serve */}
      <section className="section">
        <div className="container">
          <ScrollReveal className="section-header">
            <div className="section-eyebrow">3. Who We Serve</div>
            <h2 className="section-title">Tailored Pathways Across the Healthcare Ecosystem</h2>
          </ScrollReveal>

          <div className="corp-four-grid">
            {WHO_WE_SERVE.map((aud, idx) => (
              <ScrollReveal
                key={aud.title}
                variant="up"
                delay={idx * 70}
                className="corp-serve-card"
              >
                <div className="pillar-icon-box" style={{ marginBottom: 14 }}>
                  {SERVE_ICONS[idx]}
                </div>
                <h3 style={{ fontSize: '1.14rem', marginBottom: 8 }}>{aud.title}</h3>
                <p style={{ fontSize: '0.88rem', color: 'var(--hbs-slate)', lineHeight: 1.6, marginBottom: 16 }}>
                  {aud.description}
                </p>
                <Link to={aud.route} className="corp-text-link">
                  {aud.cta} <ArrowRight size={14} />
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose VITALIS-GENQUANTAA? */}
      <section className="section section-stone">
        <div className="container">
          <ScrollReveal className="section-header">
            <div className="section-eyebrow">4. Why Choose VITALIS-GENQUANTAA?</div>
            <h2 className="section-title">
              Your Trusted Partner for People, Performance and Progress.
            </h2>
          </ScrollReveal>

          <div className="pillars-grid">
            <ScrollReveal variant="left">
              <figure className="why-vitalis-frame">
                <img
                  src="/images/why-choose-vitalis.jpg"
                  alt="Why Choose Vitalis: Career Guidance, Mentors, Interview Prep, Skill Development, Placement Support"
                  className="why-vitalis-img"
                />
              </figure>
            </ScrollReveal>

            <div className="corp-why-grid">
              {WHY_CHOOSE_US.map((item, idx) => (
                <ScrollReveal key={item.title} variant="right" delay={idx * 60} className="corp-why-card">
                  <div className="corp-why-num">0{idx + 1}</div>
                  <div>
                    <h3 style={{ fontSize: '1.02rem', marginBottom: 4 }}>{item.title}</h3>
                    <p style={{ fontSize: '0.86rem', color: 'var(--hbs-slate)' }}>
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Our Approach */}
      <section className="section">
        <div className="container">
          <ScrollReveal className="section-header">
            <div className="section-eyebrow">5. Our Approach</div>
            <h2 className="section-title">How We Build Lasting Workforce Impact</h2>
          </ScrollReveal>

          <div className="corp-approach-grid">
            {OUR_APPROACH.map((item, idx) => (
              <ScrollReveal
                key={item.title}
                variant="up"
                delay={idx * 70}
                className="corp-approach-card"
              >
                <div className="corp-approach-step">{item.step}</div>
                <h3 style={{ fontSize: '1.12rem', marginBottom: 6 }}>{item.title}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--hbs-slate)', lineHeight: 1.55 }}>
                  {item.description}
                </p>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Vision & Mission */}
      <section className="section section-stone">
        <div className="container">
          <ScrollReveal className="section-header">
            <div className="section-eyebrow">6. Our Vision &amp; Mission</div>
            <h2 className="section-title">Guided by Purpose Across Healthcare &amp; Talent</h2>
          </ScrollReveal>

          <div className="detail-two-col">
            <ScrollReveal variant="left" className="corp-vm-card">
              <div className="corp-vm-badge">
                <Compass size={17} /> Our Vision
              </div>
              <p className="corp-vm-text">{VISION_MISSION.vision}</p>
            </ScrollReveal>

            <ScrollReveal variant="right" delay={80} className="corp-vm-card corp-vm-mission">
              <div className="corp-vm-badge" style={{ color: '#0f626c' }}>
                <Target size={17} /> Our Mission
              </div>
              <p className="corp-vm-text">{VISION_MISSION.mission}</p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* 6.5. Physical Training Campus & Laboratory Equipments */}
      <section className="section" id="training-campus">
        <div className="container">
          <ScrollReveal className="section-header">
            <div className="section-eyebrow">
              NSDC Registered • Lifesciences SDC Qualified Facility
            </div>
            <h2 className="section-title">
              700+ Recruitments, Qualified Training Classrooms &amp; Diagnostic Labs
            </h2>
            <p className="section-desc">
              A National Skill Development Corporation registered &amp; Lifesciences Skill Development
              Center qualified facility with well-equipped trainers, dedicated placement assistance,
              and NABL-standard diagnostic workflows.
            </p>
          </ScrollReveal>

          <div className="accreditation-grid">
            {ACCREDITATION_METRICS.map((item, idx) => (
              <ScrollReveal
                key={item.title}
                variant="up"
                delay={idx * 55}
                className="accreditation-card"
              >
                <div className="accreditation-stat">
                  <Award size={15} color="#a51c30" />
                  <span>{item.stat}</span>
                </div>
                <h3 className="accreditation-title">{item.title}</h3>
                <p className="accreditation-desc">{item.desc}</p>
              </ScrollReveal>
            ))}
          </div>

          <div className="campus-facilities-strip">
            {CAMPUS_FACILITIES.map((item) => (
              <span key={item} className="campus-facility-pill">
                <CheckCircle2 size={14} color="#14833e" />
                {item}
              </span>
            ))}
          </div>

          <div className="campus-gallery-grid">
            {TRAINING_CAMPUS_SPACES.map((space, idx) => (
              <ScrollReveal
                key={space.image}
                variant="up"
                delay={idx * 50}
                className="campus-photo-card"
              >
                <img
                  src={space.image}
                  alt={`${space.title} — ${space.subtitle}`}
                  className="campus-photo-img"
                />
                <div className="campus-photo-caption">
                  <strong>{space.title}</strong>
                  <span>{space.subtitle}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <div className="equipment-subhead">
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <Microscope size={20} color="#0f626c" />
              <h3 style={{ fontSize: '1.25rem', color: 'var(--hbs-ink)' }}>
                Clinical Diagnostic &amp; Imaging Equipments
              </h3>
            </div>
            <span style={{ fontSize: '0.84rem', color: 'var(--hbs-slate)', fontWeight: 600 }}>
              Pathology, Biochemistry, Immunoassay, RT-PCR &amp; Radiology Workflows
            </span>
          </div>

          <div className="equipment-grid">
            {LAB_EQUIPMENTS.map((eq, idx) => (
              <ScrollReveal
                key={eq.image}
                variant="up"
                delay={idx * 55}
                className="equipment-card"
              >
                <div className="equipment-img-box">
                  <img src={eq.image} alt={eq.name} className="equipment-img" />
                </div>
                <div className="equipment-body">
                  <div className="equipment-name">{eq.name}</div>
                  <p className="equipment-spec">{eq.spec}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {/* Candidate & Employer Testimonials */}
          <div className="testimonials-band">
            <div className="equipment-subhead" style={{ marginBottom: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                <Quote size={20} color="#a51c30" />
                <h3 style={{ fontSize: '1.3rem', color: 'var(--hbs-ink)' }}>
                  Candidate &amp; Placement Testimonials
                </h3>
              </div>
              <span style={{ fontSize: '0.84rem', color: 'var(--hbs-slate)', fontWeight: 600 }}>
                Backed by 700+ Pharma &amp; Lifesciences Recruitments
              </span>
            </div>

            <div className="corp-three-grid">
              {TESTIMONIAL_CARDS.map((t, idx) => (
                <ScrollReveal
                  key={t.role}
                  variant="up"
                  delay={idx * 60}
                  className="testimonial-card"
                >
                  <div className="testimonial-tag">{t.tag}</div>
                  <p className="testimonial-quote">“{t.quote}”</p>
                  <div className="testimonial-author">{t.role}</div>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Join the VITALIS-GENQUANTAA Network */}
      <section className="section corp-network-band">
        <div className="container">
          <ScrollReveal className="section-header">
            <div className="section-eyebrow" style={{ color: '#f4d38a' }}>
              7. Join the VITALIS-GENQUANTAA Network
            </div>
            <h2 className="section-title" style={{ color: '#ffffff' }}>
              Your Next Opportunity Starts Here.
            </h2>
            <p className="section-desc" style={{ color: '#cbd3df' }}>
              Whether you are an organization looking for exceptional talent or a professional
              looking for your next career opportunity, VITALIS-GENQUANTAA is here to support your
              journey.
            </p>
          </ScrollReveal>

          <div className="corp-three-grid">
            {NETWORK_CARDS.map((card, idx) => (
              <ScrollReveal
                key={card.audience}
                variant="up"
                delay={idx * 80}
                className="corp-network-card"
              >
                <div className="corp-network-icon">
                  {idx === 0 ? (
                    <Users size={20} />
                  ) : idx === 1 ? (
                    <UserCheck size={20} />
                  ) : (
                    <GraduationCap size={20} />
                  )}
                </div>
                <h3 style={{ color: '#ffffff', fontSize: '1.22rem', marginBottom: 8 }}>
                  {card.audience}
                </h3>
                <p style={{ color: '#d2d8e2', fontSize: '0.9rem', marginBottom: 18, lineHeight: 1.6 }}>
                  {card.description}
                </p>
                <Link to={card.route} className="btn btn-crimson btn-sm">
                  {card.cta} <ArrowRight size={14} />
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Contact Us Preview */}
      <section className="section">
        <div className="container">
          <div className="corp-contact-strip">
            <div>
              <div className="section-eyebrow">8. Contact Us</div>
              <h2 className="section-title">
                Let’s Build Better Healthcare Workforces Together.
              </h2>
              <p className="section-desc" style={{ marginBottom: 22 }}>
                Connect with VITALIS-GENQUANTAA to explore recruitment partnerships, HR solutions,
                career development programmes, and technology services.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-crimson">
                  Open Contact &amp; Enquiry Page <ArrowRight size={16} />
                </Link>
                <button
                  type="button"
                  className="btn btn-outline-dark"
                  onClick={() => onOpenInquiry(null)}
                >
                  Apply Now: Pay Screening Fee
                </button>
              </div>
            </div>

            <div className="corp-contact-cards">
              <a href={`mailto:${CORPORATE_INFO.contact.email}`} className="corp-contact-tile">
                <Mail size={18} color="#a51c30" />
                <div>
                  <div className="corp-ct-label">Email</div>
                  <div className="corp-ct-val">{CORPORATE_INFO.contact.email}</div>
                </div>
              </a>
              <a
                href={WHATSAPP_CONFIG.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="corp-contact-tile"
              >
                <Phone size={18} color="#14833e" />
                <div>
                  <div className="corp-ct-label">Phone / WhatsApp</div>
                  <div className="corp-ct-val">{CORPORATE_INFO.contact.phoneDisplay}</div>
                </div>
              </a>
              <div className="corp-contact-tile">
                <MapPin size={18} color="#0f626c" />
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
                <Globe size={18} color="#192436" />
                <div>
                  <div className="corp-ct-label">Website</div>
                  <div className="corp-ct-val">{CORPORATE_INFO.contact.website}</div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
