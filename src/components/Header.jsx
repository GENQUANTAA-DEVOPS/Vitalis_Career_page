import React from 'react';
import {
  MapPin,
  Calendar,
  ArrowUpRight,
  MessageCircle,
  Download,
  PhoneCall,
} from 'lucide-react';
import { INSTITUTION_INFO, WHATSAPP_CONFIG } from '../data/curriculumData';
import { ScrollProgressBar } from './ScrollReveal';

export default function Header({ onOpenInquiry, onOpenLead, activeSection }) {
  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'catalog', label: '9 Programmes' },
    { id: 'syllabus', label: 'Syllabus Explorer' },
    { id: 'tools', label: 'Tools & Platforms' },
    { id: 'timetable', label: '9h Daily Model' },
    { id: 'quality', label: 'Faculty & QA' },
    { id: 'policies', label: 'Policies & Credential' },
  ];

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-bar-inner">
          <div className="utility-meta">
            <span className="utility-badge">
              <span className="utility-dot" aria-hidden="true" />
              {INSTITUTION_INFO.subtitle}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <MapPin size={13} /> {INSTITUTION_INFO.location} Campus
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Calendar size={13} /> {INSTITUTION_INFO.deliveryMode}
            </span>
            <a
              href={WHATSAPP_CONFIG.chatUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 5,
                color: '#6ee7b7',
                fontWeight: 600,
              }}
            >
              <MessageCircle size={13} /> WhatsApp: {WHATSAPP_CONFIG.numberDisplay}
            </a>
          </div>
          <div style={{ color: '#cbd3df' }}>
            Proposed Institutional Curriculum • All Programme Fees + 18% GST
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand-lockup" aria-label="VITALIS Career Development Home">
            <img
              src="/images/vitalis-logo.jpg"
              alt="Vitalis — HR, Placement, Career Development"
              className="brand-logo-img"
            />
          </a>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-crimson btn-sm"
              onClick={() => onOpenInquiry(null)}
            >
              Apply Now: Pay Screening Fee
              <ArrowUpRight size={15} />
            </button>
            <button
              type="button"
              className="btn btn-outline-dark btn-sm"
              onClick={() => onOpenLead('brochure')}
            >
              <Download size={14} />
              Download Course Brochure
            </button>
            <button
              type="button"
              className="btn btn-outline-dark btn-sm"
              onClick={() => onOpenLead('consult')}
            >
              <PhoneCall size={14} />
              Visit or Consult Us
            </button>
          </div>
        </div>
      </header>

      <nav className="sticky-subnav" aria-label="In-page quick navigation">
        <ScrollProgressBar />
        <div className="container sticky-subnav-inner">
          <div className="subnav-links">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`subnav-link ${activeSection === item.id ? 'active' : ''}`}
              >
                {item.label}
              </a>
            ))}
          </div>
          <div className="subnav-cta">
            <button
              type="button"
              className="btn btn-crimson btn-sm"
              onClick={() => onOpenInquiry(null)}
            >
              Apply Now: Pay Screening Fee
            </button>
            <button
              type="button"
              className="btn btn-outline-dark btn-sm subnav-brochure-btn"
              onClick={() => onOpenLead('brochure')}
            >
              <Download size={14} />
              Brochure
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
