import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Mail, MapPin, Globe } from 'lucide-react';
import { CORPORATE_INFO } from '../data/corporateData';
import { WHATSAPP_CONFIG } from '../data/curriculumData';

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="corp-footer-grid">
          <div>
            <div className="footer-logo-wrap">
              <img
                src="/images/vitalis-logo.jpg"
                alt="Vitalis — HR, Placement, Career Development"
                className="footer-logo-img"
              />
            </div>
            <div
              style={{
                fontSize: '0.74rem',
                fontWeight: 700,
                letterSpacing: '0.1em',
                color: '#f4d38a',
                marginBottom: 8,
              }}
            >
              {CORPORATE_INFO.brand} • {CORPORATE_INFO.taglineBanner}
            </div>
            <p style={{ fontSize: '0.86rem', color: '#aeb6c2', lineHeight: 1.65, marginBottom: 14 }}>
              {CORPORATE_INFO.heroLead}
            </p>
            <a
              href={WHATSAPP_CONFIG.chatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
            >
              <MessageCircle size={15} />
              Chat on WhatsApp: {CORPORATE_INFO.contact.phoneDisplay}
            </a>
          </div>

          <div>
            <h4 style={{ color: '#ffffff', marginBottom: 12, fontSize: '0.92rem' }}>
              Platform Navigation
            </h4>
            <ul className="footer-links-list">
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About VITALIS-GENQUANTAA</Link>
              </li>
              <li>
                <Link to="/services/healthcare-recruitment">
                  Recruitment &amp; Employer Solutions
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#ffffff', marginBottom: 12, fontSize: '0.92rem' }}>
              Academy, Careers &amp; Employers
            </h4>
            <ul className="footer-links-list">
              <li>
                <Link to="/academy">Career Development Academy (9 Tracks)</Link>
              </li>
              <li>
                <Link to="/careers">Careers &amp; Open Job Opportunities</Link>
              </li>
              <li>
                <Link to="/careers/admin">Recruiter Admin Console</Link>
              </li>
              <li>
                <Link to="/services/healthcare-recruitment#employer-registration">
                  Employer Registration / Partner With Us
                </Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: '#ffffff', marginBottom: 12, fontSize: '0.92rem' }}>
              Corporate Contact
            </h4>
            <ul className="footer-links-list">
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Mail size={14} color="#f4d38a" />
                <a href={`mailto:${CORPORATE_INFO.contact.email}`}>
                  {CORPORATE_INFO.contact.email}
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MessageCircle size={14} color="#6ee7b7" />
                <a href={WHATSAPP_CONFIG.chatUrl} target="_blank" rel="noopener noreferrer">
                  {CORPORATE_INFO.contact.phoneDisplay}
                </a>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <MapPin size={14} color="#f4d38a" />
                <span>Corporate Office: {CORPORATE_INFO.contact.location}</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 8 }}>
                <MapPin size={14} color="#6ee7b7" style={{ flexShrink: 0, marginTop: 3 }} />
                <span>Training Centre: {CORPORATE_INFO.contact.trainingLocation}</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <Globe size={14} color="#f4d38a" />
                <a
                  href={`https://${CORPORATE_INFO.contact.website}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {CORPORATE_INFO.contact.website}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{CORPORATE_INFO.footerTagline}</span>
          <span>© {new Date().getFullYear()} VITALIS-GENQUANTAA • All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
}
