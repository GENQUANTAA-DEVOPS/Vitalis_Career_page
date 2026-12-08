import React from 'react';
import { Calendar, Clock, MonitorPlay, IndianRupee, ArrowRight } from 'lucide-react';
import { DEMO_REGISTRATION_URL } from '../data/curriculumData';

export default function DemoRegisterBanner({
  variant = 'crimson',
  eyebrow = 'Free Live Online Demo Session',
  heading = 'Join the Live Demo Session on AI in Healthcare',
  subtext = 'Meet industry experts, explore real-world healthcare AI applications, and get your questions answered on curriculum outcomes and career pathways.',
}) {
  return (
    <section className={`demo-cta-band demo-cta-${variant}`} aria-label="Demo Session Registration">
      <div className="container">
        <div className="demo-cta-card">
          <div className="demo-cta-copy">
            <div className="demo-cta-eyebrow">{eyebrow}</div>
            <h2 className="demo-cta-title">{heading}</h2>
            <p className="demo-cta-desc">{subtext}</p>

            <div className="demo-cta-chips">
              <span className="demo-cta-chip">
                <Calendar size={14} /> Date: 12th Dec
              </span>
              <span className="demo-cta-chip">
                <Clock size={14} /> 5:00 PM (IST)
              </span>
              <span className="demo-cta-chip">
                <MonitorPlay size={14} /> Mode: Live Online
              </span>
              <span className="demo-cta-chip">
                <IndianRupee size={14} /> No Fee to Attend
              </span>
            </div>
          </div>

          <div className="demo-cta-action">
            <a
              href={DEMO_REGISTRATION_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`btn ${variant === 'crimson' ? 'btn-gold-solid' : 'btn-crimson'} demo-cta-btn`}
            >
              Register Now (Free)
              <ArrowRight size={16} />
            </a>
            <span className="demo-cta-note">
              Open for Professionals &amp; Students • Instant Google Form Registration
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
