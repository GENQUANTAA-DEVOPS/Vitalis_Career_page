import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { X, Calendar, Clock, ArrowRight, Sparkles, MonitorPlay, MessageCircle, CreditCard } from 'lucide-react';
import {
  DEMO_REGISTRATION_URL,
  WHATSAPP_CONFIG,
  INITIAL_REGISTRATION_FEE_INR,
} from '../data/curriculumData';

export function BatchSundaySpotlight({ onApplyNow }) {
  return (
    <section className="section section-stone home-batch-spotlight">
      <div className="container">
        <div className="home-batch-card">
          <div className="batch-funnel-grid">
            <div
              role="button"
              tabIndex={0}
              className="batch-funnel-img-wrap"
              onClick={onApplyNow}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onApplyNow();
                }
              }}
              aria-label="Enroll in Batch Starting Sunday Beginner Healthcare Technology Courses"
            >
              <img
                src="/images/batch-sunday-funnel.jpg"
                alt="Batch Starting Sunday — VITALIS GENQUANTAA Beginner Level Healthcare Technology Courses (5 Days, 7:00 PM IST)"
                className="home-batch-poster-img"
              />
            </div>

            <div className="batch-funnel-side">
              <div className="hero-eyebrow" style={{ color: 'var(--hbs-crimson)', marginBottom: 8 }}>
                <Sparkles size={14} /> Batch Starting Sunday
              </div>
              <h2 className="batch-funnel-title">
                Ultra Short Term Healthcare Tech Tracks
              </h2>
              <p className="batch-funnel-desc">
                9 beginner-friendly 5-day intensive courses (45 hours) crafted for students,
                freshers, and healthcare professionals—zero prior technical background required.
              </p>

              <div className="demo-welcome-facts" style={{ marginBottom: 16 }}>
                <div className="demo-welcome-fact">
                  <Calendar size={15} color="#a51c30" />
                  <span>
                    <strong>Schedule:</strong> Mon–Fri OR 5 Sundays (once/week)
                  </span>
                </div>
                <div className="demo-welcome-fact">
                  <Clock size={15} color="#a51c30" />
                  <span>
                    <strong>Class Time:</strong> 7:00 PM (IST) Evening Batch
                  </span>
                </div>
                <div className="demo-welcome-fact">
                  <MonitorPlay size={15} color="#a51c30" />
                  <span>
                    <strong>Course Duration:</strong> 5 Days (45 Hrs) • Starting ₹6,293 incl. GST
                  </span>
                </div>
              </div>

              <div className="batch-funnel-actions">
                <button
                  type="button"
                  className="btn btn-crimson"
                  style={{ width: '100%' }}
                  onClick={onApplyNow}
                >
                  <CreditCard size={16} />
                  Reserve Seat (₹{INITIAL_REGISTRATION_FEE_INR})
                  <ArrowRight size={15} />
                </button>

                <a
                  href={WHATSAPP_CONFIG.chatUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-whatsapp"
                  style={{ width: '100%' }}
                >
                  <MessageCircle size={16} />
                  WhatsApp: {WHATSAPP_CONFIG.numberDisplay}
                </a>

                <a
                  href="#beginner-tracks"
                  className="btn btn-outline-dark btn-sm"
                  style={{ width: '100%' }}
                >
                  Explore All 9 Beginner Courses &amp; Fees
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FloatingBatchFunnelCard({ onApplyNow }) {
  const [minimized, setMinimized] = useState(false);

  if (minimized) {
    return (
      <div className="floating-demo-pill-wrap">
        <button
          type="button"
          className="btn btn-crimson btn-sm floating-demo-pill"
          onClick={onApplyNow}
        >
          <Calendar size={14} />
          Batch Starting Sunday • Reserve Seat (₹{INITIAL_REGISTRATION_FEE_INR})
          <ArrowRight size={14} />
        </button>
        <button
          type="button"
          className="floating-pill-expand"
          onClick={() => setMinimized(false)}
          aria-label="Expand batch funnel card"
          title="Expand Batch Starting Sunday card"
        >
          +
        </button>
      </div>
    );
  }

  return (
    <aside
      className="floating-demo-card animate-in"
      aria-label="Batch Starting Sunday Side Registration Card"
    >
      <button
        type="button"
        className="floating-demo-close"
        onClick={() => setMinimized(true)}
        aria-label="Minimize batch card"
      >
        <X size={14} />
      </button>

      <div className="floating-demo-inner">
        <div
          role="button"
          tabIndex={0}
          onClick={onApplyNow}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onApplyNow();
            }
          }}
          className="floating-demo-thumb-link"
          style={{ cursor: 'pointer', width: 114, height: 78, background: '#ffffff' }}
        >
          <img
            src="/images/batch-sunday-funnel.jpg"
            alt="Batch Starting Sunday — Beginner Healthcare Technology Courses"
            className="floating-demo-thumb"
            style={{ objectFit: 'contain' }}
          />
        </div>

        <div className="floating-demo-body">
          <div className="floating-demo-eyebrow">Batch Starting Sunday</div>
          <div className="floating-demo-title">5-Day Healthcare AI Batch</div>
          <div className="floating-demo-meta">7:00 PM IST • Mon–Fri / 5 Sundays</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={onApplyNow}
              className="btn btn-crimson btn-sm floating-demo-cta"
              style={{ flex: 1 }}
            >
              Reserve (₹{INITIAL_REGISTRATION_FEE_INR})
              <ArrowRight size={13} />
            </button>
            <a
              href={WHATSAPP_CONFIG.chatUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-whatsapp btn-sm"
              style={{ padding: '6px 9px' }}
              aria-label="Chat on WhatsApp"
              title="Chat on WhatsApp"
            >
              <MessageCircle size={14} />
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}

export function HomeBatchFunnelModal({ isOpen, onClose, onApplyNow }) {
  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Batch Starting Sunday — VITALIS GENQUANTAA Beginner Healthcare Technology Courses"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-panel batch-funnel-modal animate-in">
        <button
          type="button"
          className="modal-close-btn demo-modal-floating-close"
          onClick={onClose}
          aria-label="Close announcement popup"
        >
          <X size={18} />
        </button>

        <div className="batch-funnel-grid">
          <div
            role="button"
            tabIndex={0}
            className="batch-funnel-img-wrap"
            onClick={() => {
              onClose();
              onApplyNow();
            }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClose();
                onApplyNow();
              }
            }}
            aria-label="Register for Batch Starting Sunday"
          >
            <img
              src="/images/batch-sunday-funnel.jpg"
              alt="Batch Starting Sunday — VITALIS GENQUANTAA Beginner Level Healthcare Technology Courses (5 Days, 7:00 PM IST)"
              className="batch-funnel-img"
            />
          </div>

          <div className="batch-funnel-side">
            <div className="hero-eyebrow" style={{ color: 'var(--hbs-crimson)', marginBottom: 8 }}>
              <Sparkles size={14} /> Batch Starting Sunday
            </div>
            <h3 className="batch-funnel-title">
              Ultra Short Term Healthcare Tech Tracks
            </h3>
            <p className="batch-funnel-desc">
              Beginner-friendly 5-day intensive batches (45 hours) designed for students, freshers,
              and healthcare professionals—no prior coding required.
            </p>

            <div className="demo-welcome-facts" style={{ marginBottom: 16 }}>
              <div className="demo-welcome-fact">
                <Calendar size={15} color="#a51c30" />
                <span>
                  <strong>Schedule:</strong> Mon–Fri OR 5 Sundays
                </span>
              </div>
              <div className="demo-welcome-fact">
                <Clock size={15} color="#a51c30" />
                <span>
                  <strong>Class Time:</strong> 7:00 PM (IST) Evening Batch
                </span>
              </div>
              <div className="demo-welcome-fact">
                <MonitorPlay size={15} color="#a51c30" />
                <span>
                  <strong>Duration:</strong> 5 Days (45 Hours) • Starting ₹6,293 incl. GST
                </span>
              </div>
            </div>

            <div className="batch-funnel-actions">
              <button
                type="button"
                className="btn btn-crimson"
                style={{ width: '100%' }}
                onClick={() => {
                  onClose();
                  onApplyNow();
                }}
              >
                <CreditCard size={16} />
                Reserve Seat (₹{INITIAL_REGISTRATION_FEE_INR})
                <ArrowRight size={15} />
              </button>

              <a
                href={WHATSAPP_CONFIG.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ width: '100%' }}
              >
                <MessageCircle size={16} />
                WhatsApp: {WHATSAPP_CONFIG.numberDisplay}
              </a>

              <Link
                to="/academy#beginner-tracks"
                className="btn btn-outline-dark btn-sm"
                style={{ width: '100%' }}
                onClick={onClose}
              >
                View All 9 Beginner Courses &amp; Fees
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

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
