import React from 'react';
import {
  Clock,
  BookOpen,
  Award,
  MapPin,
  IndianRupee,
  ArrowRight,
  FileText,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  MessageCircle,
  CreditCard,
} from 'lucide-react';
import {
  INSTITUTION_INFO,
  DEMO_REGISTRATION_URL,
  WHATSAPP_CONFIG,
  INITIAL_REGISTRATION_FEE_INR,
} from '../data/curriculumData';
import { AnimatedNumber } from './ScrollReveal';

export default function HeroSection({ onPreRegister }) {
  const keyFacts = [
    {
      icon: <BookOpen size={14} />,
      label: 'Programmes',
      value: (
        <>
          <AnimatedNumber value={9} /> Tracks
        </>
      ),
      sub: '3 Advanced • 6 Certifications',
    },
    {
      icon: <Clock size={14} />,
      label: 'Duration & Hours',
      value: '90 / 45 Days',
      sub: '810 or 405 academic hours',
    },
    {
      icon: <Award size={14} />,
      label: 'Daily Cadence',
      value: '9 Hours / Day',
      sub: '6 structured learning blocks',
    },
    {
      icon: <IndianRupee size={14} />,
      label: 'Programme Tuition',
      value: '₹47,998 – ₹1,43,998',
      sub: '+ 18% GST applicable',
    },
    {
      icon: <MapPin size={14} />,
      label: 'Format',
      value: 'Classroom Live',
      sub: 'Hyderabad • Hands-on labs',
    },
  ];

  return (
    <>
      <section id="overview" className="hero-section">
        <div className="hero-bg-layer" aria-hidden="true">
          <img src="/images/hero-medtech.jpg" alt="" className="hero-bg-image" />
          <div className="hero-bg-scrim" />
        </div>

        <div className="container">
          <div className="hero-grid animate-in">
            <div>
              <div className="hero-eyebrow">
                <span className="hero-eyebrow-rule" aria-hidden="true" />
                VITALIS Career Development • 2026–2027 Catalog
              </div>
              <h1 className="hero-title">
                Healthcare Technology Programmes Built for{' '}
                <span className="hero-title-accent">Clinical, Data &amp; AI</span> Practice
              </h1>
              <p className="hero-lead">{INSTITUTION_INFO.overviewSummary}</p>

              <div className="hero-mini-tracks">
                {INSTITUTION_INFO.tracksSummary.map((track) => (
                  <div key={track.id} className="hero-mini-track-pill">
                    <strong>{track.label}:</strong> {track.duration} ({track.hours})
                  </div>
                ))}
              </div>

              <div className="hero-cta-row">
                <button
                  type="button"
                  className="btn btn-crimson"
                  onClick={onPreRegister}
                >
                  <CreditCard size={16} />
                  Pre-Register Seat (₹{INITIAL_REGISTRATION_FEE_INR})
                </button>
                <a href="#catalog" className="btn btn-outline-light">
                  Explore All 9 Programmes
                  <ArrowRight size={16} />
                </a>
                <a href="#syllabus" className="btn btn-outline-light">
                  <FileText size={16} />
                  Inspect Syllabus
                </a>
                <a
                  href={DEMO_REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-outline-light"
                >
                  <Calendar size={16} />
                  Free 12th Dec Demo
                </a>
                <a
                  href={WHATSAPP_CONFIG.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                >
                  <MessageCircle size={16} />
                  Chat on WhatsApp ({WHATSAPP_CONFIG.numberDisplay})
                </a>
              </div>

              <div className="hero-trust-strip">
                <span className="hero-trust-item">
                  <CheckCircle2 size={15} color="#f4d38a" /> Mandatory Live Capstones
                </span>
                <span className="hero-trust-item">
                  <ShieldCheck size={15} color="#f4d38a" /> Synthetic &amp; Authorised Data Only
                </span>
                <span className="hero-trust-item">
                  <Award size={15} color="#f4d38a" /> 1:10 AI/ML Project Mentoring
                </span>
              </div>
            </div>

            <aside className="hero-poster-card" aria-label="Upcoming Demo Session on AI in Healthcare">
              <div className="hero-poster-header">
                <span className="hero-live-pill">Upcoming Live Event</span>
                <span className="hero-poster-meta">12th Dec • 5:00 PM IST • Free</span>
              </div>

              <a
                href={DEMO_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-poster-image-btn"
                aria-label="Register for the Demo Session on AI in Healthcare on 12th Dec"
              >
                <img
                  src="/images/vitalis-demo-hero.jpg"
                  alt="Vitalis Live Demo Session on AI in Healthcare - 12th Dec at 5:00 PM IST, Live Online, No Fee to Attend"
                  className="hero-poster-img"
                />
              </a>

              <div className="hero-poster-footer">
                <div>
                  <div style={{ fontWeight: 700, color: '#ffffff', fontSize: '0.9rem' }}>
                    Demo Session on AI in Healthcare
                  </div>
                  <div style={{ fontSize: '0.77rem', color: '#cbd3df' }}>
                    Live Online • Open for Professionals &amp; Students
                  </div>
                </div>
                <a
                  href={DEMO_REGISTRATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-crimson btn-sm"
                >
                  Register Now
                  <ArrowRight size={14} />
                </a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <div className="key-facts-band">
        <div className="container key-facts-wrapper">
          <div className="key-facts-bar" role="region" aria-label="Programme Key Facts">
            {keyFacts.map((fact) => (
              <div key={fact.label} className="key-fact-item">
                <div className="key-fact-label">
                  {fact.icon}
                  <span>{fact.label}</span>
                </div>
                <div className="key-fact-value">{fact.value}</div>
                <div className="key-fact-sub">{fact.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
