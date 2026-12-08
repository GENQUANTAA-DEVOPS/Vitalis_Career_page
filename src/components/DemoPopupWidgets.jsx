import React, { useState, useEffect } from 'react';
import { X, Calendar, Clock, ArrowRight, Sparkles, MonitorPlay, MessageCircle } from 'lucide-react';
import { DEMO_REGISTRATION_URL, WHATSAPP_CONFIG } from '../data/curriculumData';

export function DemoWelcomeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Live Demo Session on AI in Healthcare"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel demo-welcome-modal animate-in">
        <button
          type="button"
          className="modal-close-btn demo-modal-floating-close"
          onClick={onClose}
          aria-label="Close demo popup"
        >
          <X size={18} />
        </button>

        <div className="demo-welcome-grid">
          <a
            href={DEMO_REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="demo-welcome-poster-wrap"
            onClick={onClose}
          >
            <img
              src="/images/vitalis-demo-hero.jpg"
              alt="Vitalis Live Demo Session on AI in Healthcare - 12th Dec at 5:00 PM IST"
              className="demo-welcome-poster-img"
            />
          </a>

          <div className="demo-welcome-content">
            <div className="hero-eyebrow" style={{ color: 'var(--hbs-crimson)', marginBottom: 10 }}>
              <Sparkles size={14} /> Free Live Online Event
            </div>
            <h3 className="demo-welcome-title">
              Demo Session on AI in Healthcare
            </h3>
            <p className="demo-welcome-desc">
              Experience the VITALIS programme firsthand, see real-world healthcare AI applications,
              interact with industry experts, and discover career pathways.
            </p>

            <div className="demo-welcome-facts">
              <div className="demo-welcome-fact">
                <Calendar size={15} color="#a51c30" />
                <span>
                  <strong>Date:</strong> 12th Dec
                </span>
              </div>
              <div className="demo-welcome-fact">
                <Clock size={15} color="#a51c30" />
                <span>
                  <strong>Time:</strong> 5:00 PM (IST)
                </span>
              </div>
              <div className="demo-welcome-fact">
                <MonitorPlay size={15} color="#a51c30" />
                <span>
                  <strong>Mode:</strong> Live Online • No Fee to Attend
                </span>
              </div>
            </div>

            <div className="demo-welcome-actions">
              <a
                href={DEMO_REGISTRATION_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-crimson"
                style={{ width: '100%' }}
                onClick={onClose}
              >
                Register Now (Free)
                <ArrowRight size={16} />
              </a>
              <button
                type="button"
                className="btn btn-outline-dark btn-sm"
                style={{ width: '100%' }}
                onClick={onClose}
              >
                Explore 9 Programmes First
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FloatingScrollDemoCard({ hasCompareBar }) {
  const [visible, setVisible] = useState(false);
  const [minimized, setMinimized] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  const bottomOffsetClass = hasCompareBar ? 'floating-demo-shifted' : '';

  if (minimized) {
    return (
      <div className={`floating-demo-pill-wrap ${bottomOffsetClass}`}>
        <a
          href={DEMO_REGISTRATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-crimson btn-sm floating-demo-pill"
        >
          <Calendar size={14} />
          12th Dec Free AI Demo • Register
          <ArrowRight size={14} />
        </a>
        <button
          type="button"
          className="floating-pill-expand"
          onClick={() => setMinimized(false)}
          aria-label="Expand demo card"
          title="Expand demo registration card"
        >
          +
        </button>
      </div>
    );
  }

  return (
    <aside
      className={`floating-demo-card animate-in ${bottomOffsetClass}`}
      aria-label="Floating Demo Session Registration Card"
    >
      <button
        type="button"
        className="floating-demo-close"
        onClick={() => setMinimized(true)}
        aria-label="Minimize demo card"
      >
        <X size={14} />
      </button>

      <div className="floating-demo-inner">
        <a
          href={DEMO_REGISTRATION_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="floating-demo-thumb-link"
        >
          <img
            src="/images/vitalis-demo-hero.jpg"
            alt="Demo Session on AI in Healthcare"
            className="floating-demo-thumb"
          />
        </a>

        <div className="floating-demo-body">
          <div className="floating-demo-eyebrow">Free Live Demo • 12th Dec</div>
          <div className="floating-demo-title">AI in Healthcare Session</div>
          <div className="floating-demo-meta">5:00 PM IST • Live Online</div>
          <a
            href={DEMO_REGISTRATION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-crimson btn-sm floating-demo-cta"
          >
            Register Now
            <ArrowRight size={13} />
          </a>
        </div>
      </div>
    </aside>
  );
}

export function FloatingWhatsAppButton() {
  return (
    <a
      href={WHATSAPP_CONFIG.chatUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-whatsapp-btn"
      aria-label={`Chat on WhatsApp at ${WHATSAPP_CONFIG.numberDisplay}`}
    >
      <MessageCircle size={18} />
      <span>
        Chat on WhatsApp • <strong>{WHATSAPP_CONFIG.numberDisplay}</strong>
      </span>
    </a>
  );
}
