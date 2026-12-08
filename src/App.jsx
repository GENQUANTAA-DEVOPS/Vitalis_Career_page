import React, { useMemo, useState, useEffect } from 'react';
import { PROGRAMMES, INSTITUTION_INFO, WHATSAPP_CONFIG } from './data/curriculumData';
import { MessageCircle } from 'lucide-react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import LearningPillars from './components/LearningPillars';
import ProgramCatalog from './components/ProgramCatalog';
import SyllabusExplorer from './components/SyllabusExplorer';
import ToolsShowcase from './components/ToolsShowcase';
import AcademicFrameworkSection from './components/AcademicFrameworkSection';
import DemoRegisterBanner from './components/DemoRegisterBanner';
import { DemoWelcomeModal, FloatingScrollDemoCard, FloatingWhatsAppButton } from './components/DemoPopupWidgets';
import { CompareModal, InquiryModal, PaymentReturnModal, LeadCaptureModal } from './components/Modals';

export default function App() {
  const [trackFilter, setTrackFilter] = useState('all');
  const [domainFilter, setDomainFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('order');
  const [selectedSyllabusId, setSelectedSyllabusId] = useState(1);
  const [compareIds, setCompareIds] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [inquiryProgramme, setInquiryProgramme] = useState(undefined);
  const [leadModalMode, setLeadModalMode] = useState(null);
  const [activeSection, setActiveSection] = useState('overview');
  const [showWelcomePopup, setShowWelcomePopup] = useState(false);
  const [returnOrderId, setReturnOrderId] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const oid = params.get('order_id');
    if (oid) {
      setReturnOrderId(oid);
      const cleanUrl = window.location.pathname + window.location.hash;
      window.history.replaceState({}, document.title, cleanUrl);
      return;
    }
    const timer = setTimeout(() => {
      setShowWelcomePopup(true);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  const allDomains = useMemo(() => {
    const set = new Set();
    PROGRAMMES.forEach((p) => p.domainTags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, []);

  const filteredProgrammes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PROGRAMMES.filter((p) => {
      if (trackFilter !== 'all' && p.category !== trackFilter) return false;
      if (domainFilter !== 'all' && !p.domainTags.includes(domainFilter)) return false;

      if (q) {
        const haystack = [
          p.title,
          p.objective,
          p.capstone,
          ...p.domainTags,
          ...p.tools,
          ...p.careers,
          ...p.modules.map((m) => `${m.title} ${m.topics} ${m.evidence}`),
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(q)) return false;
      }

      return true;
    });

    if (sortBy === 'fee-asc') return [...list].sort((a, b) => a.fee - b.fee);
    if (sortBy === 'fee-desc') return [...list].sort((a, b) => b.fee - a.fee);
    if (sortBy === 'duration-desc') {
      return [...list].sort((a, b) => b.durationDays - a.durationDays || a.id - b.id);
    }
    return [...list].sort((a, b) => a.id - b.id);
  }, [trackFilter, domainFilter, searchQuery, sortBy]);

  useEffect(() => {
    const sectionIds = ['overview', 'catalog', 'syllabus', 'tools', 'timetable', 'quality', 'policies'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sectionIds[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelectProgramme = (id) => {
    setSelectedSyllabusId(id);
    const el = document.getElementById('syllabus');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleToggleCompare = (id) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((item) => item !== id);
      if (prev.length >= 3) return prev;
      return [...prev, id];
    });
  };

  const comparedProgrammes = useMemo(
    () => PROGRAMMES.filter((p) => compareIds.includes(p.id)),
    [compareIds],
  );

  return (
    <div id="top">
      <Header
        activeSection={activeSection}
        onOpenInquiry={(prog) => setInquiryProgramme(prog)}
        onOpenLead={(mode) => setLeadModalMode(mode)}
      />

      <main>
        <HeroSection onPreRegister={() => setInquiryProgramme(null)} />

        <LearningPillars />

        <ProgramCatalog
          programmes={filteredProgrammes}
          allDomains={allDomains}
          trackFilter={trackFilter}
          setTrackFilter={setTrackFilter}
          domainFilter={domainFilter}
          setDomainFilter={setDomainFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          sortBy={sortBy}
          setSortBy={setSortBy}
          onSelectProgramme={handleSelectProgramme}
          onPreRegister={(prog) => setInquiryProgramme(prog)}
          compareIds={compareIds}
          onToggleCompare={handleToggleCompare}
          onOpenCompare={() => setIsCompareOpen(true)}
        />

        <SyllabusExplorer
          programmes={PROGRAMMES}
          selectedId={selectedSyllabusId}
          onSelectId={setSelectedSyllabusId}
          onOpenInquiry={(prog) => setInquiryProgramme(prog)}
        />

        <ToolsShowcase />

        <AcademicFrameworkSection />

        <DemoRegisterBanner
          variant="dark"
          eyebrow="Limited Live Seats • 12th Dec at 5:00 PM IST"
          heading="Reserve Your Free Spot for the Demo Session Today"
          subtext="Open for healthcare professionals, life science graduates, software engineers, and students looking to build career-ready portfolios in healthcare technology."
        />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo-wrap">
                <img
                  src="/images/vitalis-logo.jpg"
                  alt="Vitalis — HR, Placement, Career Development"
                  className="footer-logo-img"
                />
              </div>
              <div style={{ fontSize: '0.76rem', color: '#9aa3af', marginBottom: 10 }}>
                {INSTITUTION_INFO.subtitle}
              </div>
              <p style={{ fontSize: '0.86rem', color: '#aeb6c2', lineHeight: 1.65, marginBottom: 14 }}>
                {INSTITUTION_INFO.tagline}. Structured classroom-live technical education spanning
                healthcare AI, analytics, EHR software engineering, medical IoT, cloud
                cybersecurity, and digital hospital systems.
              </p>
              <a
                href={WHATSAPP_CONFIG.chatUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
              >
                <MessageCircle size={15} />
                Chat on WhatsApp: {WHATSAPP_CONFIG.numberDisplay}
              </a>
            </div>

            <div>
              <h4 style={{ color: '#ffffff', marginBottom: 12, fontSize: '0.92rem' }}>
                Specialised Programmes (90 Days)
              </h4>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'grid',
                  gap: 8,
                  fontSize: '0.84rem',
                }}
              >
                {PROGRAMMES.slice(0, 3).map((p) => (
                  <li key={p.id}>
                    <a
                      href="#syllabus"
                      onClick={() => setSelectedSyllabusId(p.id)}
                      style={{ color: '#d0d5dd' }}
                    >
                      {p.shortTitle} ({p.feeFormatted} + 18% GST)
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 style={{ color: '#ffffff', marginBottom: 12, fontSize: '0.92rem' }}>
                Professional Certifications (45 Days)
              </h4>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: 0,
                  display: 'grid',
                  gap: 8,
                  fontSize: '0.84rem',
                }}
              >
                {PROGRAMMES.slice(3).map((p) => (
                  <li key={p.id}>
                    <a
                      href="#syllabus"
                      onClick={() => setSelectedSyllabusId(p.id)}
                      style={{ color: '#d0d5dd' }}
                    >
                      {p.shortTitle} ({p.feeFormatted} + 18% GST)
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="footer-bottom">
            <span>
              © 2026–2027 VITALIS Career Development • Hyderabad • Classroom Live Training
            </span>
            <span>
              All programme fees subject to + 18% GST • Educational prototypes use
              synthetic/public/authorised datasets only
            </span>
          </div>
        </div>
      </footer>

      {isCompareOpen && (
        <CompareModal
          programmes={comparedProgrammes}
          onClose={() => setIsCompareOpen(false)}
          onSelectForSyllabus={handleSelectProgramme}
        />
      )}

      {inquiryProgramme !== undefined && (
        <InquiryModal
          programmes={PROGRAMMES}
          initialProgramme={inquiryProgramme}
          onClose={() => setInquiryProgramme(undefined)}
        />
      )}

      <DemoWelcomeModal
        isOpen={showWelcomePopup}
        onClose={() => setShowWelcomePopup(false)}
      />

      <FloatingScrollDemoCard hasCompareBar={compareIds.length > 0} />
      <FloatingWhatsAppButton />

      <PaymentReturnModal
        orderId={returnOrderId}
        onClose={() => setReturnOrderId('')}
      />

      <LeadCaptureModal
        mode={leadModalMode}
        programmes={PROGRAMMES}
        onClose={() => setLeadModalMode(null)}
      />
    </div>
  );
}
