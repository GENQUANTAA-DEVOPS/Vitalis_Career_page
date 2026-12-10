import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  MapPin,
  Mail,
  MessageCircle,
  Download,
  PhoneCall,
  ArrowUpRight,
  Menu,
  X,
} from 'lucide-react';
import { CORPORATE_INFO } from '../data/corporateData';
import { WHATSAPP_CONFIG } from '../data/curriculumData';
import { ScrollProgressBar } from './ScrollReveal';

export default function SiteHeader({ onOpenInquiry, onOpenLead }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { to: '/', label: 'Home', end: true },
    { to: '/about', label: 'About Us' },
    { to: '/services/hr', label: 'HR Services' },
    { to: '/services/healthcare-recruitment', label: 'Healthcare' },
    { to: '/academy', label: 'Academy' },
    { to: '/services/ai-it', label: 'AI & IT' },
    { to: '/employers', label: 'Employers' },
    { to: '/careers', label: 'Careers' },
    { to: '/contact', label: 'Contact Us' },
  ];

  return (
    <>
      <div className="utility-bar">
        <div className="container utility-bar-inner">
          <div className="utility-meta">
            <span className="utility-badge">
              <span className="utility-dot" aria-hidden="true" />
              {CORPORATE_INFO.brand} • {CORPORATE_INFO.taglineBanner}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <MapPin size={13} /> {CORPORATE_INFO.contact.location}
            </span>
            <a
              href={`mailto:${CORPORATE_INFO.contact.email}`}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#e2e6ee' }}
            >
              <Mail size={13} /> {CORPORATE_INFO.contact.email}
            </a>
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
              <MessageCircle size={13} /> WhatsApp: {CORPORATE_INFO.contact.phoneDisplay}
            </a>
          </div>
          <div style={{ color: '#cbd3df' }}>{CORPORATE_INFO.brandPromise}</div>
        </div>
      </div>

      <header className="site-header corporate-header">
        <ScrollProgressBar />
        <div className="container corp-header-top">
          <Link to="/" className="brand-lockup" aria-label="VITALIS-GENQUANTAA Home">
            <img
              src="/images/vitalis-logo.jpg"
              alt="Vitalis — HR, Placement, Career Development"
              className="brand-logo-img"
            />
          </Link>

          <div className="header-actions desktop-header-actions">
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

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        <nav className="corp-nav-bar" aria-label="Main Website Navigation">
          <div className="container corp-nav-links">
            {navLinks.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={Boolean(item.end)}
                className={({ isActive }) => `corp-nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="corp-mobile-drawer">
            <div className="container">
              <div className="corp-mobile-links">
                {navLinks.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={Boolean(item.end)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) => `corp-mobile-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <div className="corp-mobile-ctas">
                <button
                  type="button"
                  className="btn btn-crimson btn-sm"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenInquiry(null);
                  }}
                >
                  Apply Now: Pay Screening Fee
                </button>
                <button
                  type="button"
                  className="btn btn-outline-dark btn-sm"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLead('brochure');
                  }}
                >
                  Download Course Brochure
                </button>
                <button
                  type="button"
                  className="btn btn-outline-dark btn-sm"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenLead('consult');
                  }}
                >
                  Visit or Consult Us
                </button>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
