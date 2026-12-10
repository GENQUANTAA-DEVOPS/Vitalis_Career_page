import React, { useMemo, useState, useEffect } from 'react';
import { PROGRAMMES, BEGINNER_COURSES } from '../data/curriculumData';
import HeroSection from '../components/HeroSection';
import LearningPillars from '../components/LearningPillars';
import ProgramCatalog from '../components/ProgramCatalog';
import BeginnerTracksSection from '../components/BeginnerTracksSection';
import SyllabusExplorer from '../components/SyllabusExplorer';
import ToolsShowcase from '../components/ToolsShowcase';
import AcademicFrameworkSection from '../components/AcademicFrameworkSection';
import DemoRegisterBanner from '../components/DemoRegisterBanner';
import {
  DemoWelcomeModal,
  FloatingScrollDemoCard,
  BatchSundaySpotlight,
} from '../components/DemoPopupWidgets';

export default function AcademyPage({
  onPreRegister,
  compareIds,
  onToggleCompare,
  onOpenCompare,
}) {
  const [trackFilter, setTrackFilter] = useState('all');
  const [domainFilter, setDomainFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('order');
  const [selectedSyllabusId, setSelectedSyllabusId] = useState(1);
  const [activeSection, setActiveSection] = useState('overview');
  const [showWelcomePopup, setShowWelcomePopup] = useState(false);

  const academyNav = [
    { id: 'overview', label: 'Overview' },
    { id: 'catalog', label: '9 Programmes' },
    { id: 'beginner-tracks', label: 'Ultra Short Term (5d)' },
    { id: 'syllabus', label: 'Syllabus Explorer' },
    { id: 'tools', label: 'Tools & Platforms' },
    { id: 'timetable', label: '9h Daily Model' },
    { id: 'quality', label: 'Faculty & QA' },
    { id: 'policies', label: 'Policies & Credential' },
  ];

  useEffect(() => {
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
    const sectionIds = ['overview', 'catalog', 'beginner-tracks', 'syllabus', 'tools', 'timetable', 'quality', 'policies'];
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

  return (
    <>
      <nav className="sticky-subnav" aria-label="Academy quick navigation">
        <div className="container sticky-subnav-inner">
          <div className="subnav-links">
            {academyNav.map((item) => (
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
              onClick={() => onPreRegister(null)}
            >
              Apply Now: Pay Screening Fee
            </button>
          </div>
        </div>
      </nav>

      <main>
        <HeroSection onPreRegister={() => onPreRegister(null)} />

        <BatchSundaySpotlight onApplyNow={() => onPreRegister(BEGINNER_COURSES[0])} />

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
          onPreRegister={(prog) => onPreRegister(prog)}
          compareIds={compareIds}
          onToggleCompare={onToggleCompare}
          onOpenCompare={onOpenCompare}
        />

        <BeginnerTracksSection onPreRegister={(prog) => onPreRegister(prog)} />

        <SyllabusExplorer
          programmes={PROGRAMMES}
          selectedId={selectedSyllabusId}
          onSelectId={setSelectedSyllabusId}
          onOpenInquiry={(prog) => onPreRegister(prog)}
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

      <DemoWelcomeModal
        isOpen={showWelcomePopup}
        onClose={() => setShowWelcomePopup(false)}
      />

      <FloatingScrollDemoCard hasCompareBar={compareIds.length > 0} />
    </>
  );
}
