import React, { useMemo, useState, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { PROGRAMMES } from './data/curriculumData';
import SiteHeader from './components/SiteHeader';
import SiteFooter from './components/SiteFooter';
import HomePage from './pages/HomePage';
import AcademyPage from './pages/AcademyPage';
import {
  AboutPage,
  ServiceDetailPage,
  EmployersPage,
  ContactPage,
} from './pages/CorporatePages';
import { CareersPortal } from './components/CareersPortal';
import { AdminDashboard } from './components/AdminDashboard';
import { FloatingWhatsAppButton } from './components/DemoPopupWidgets';
import {
  CompareModal,
  InquiryModal,
  PaymentReturnModal,
  LeadCaptureModal,
} from './components/Modals';

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  const navigate = useNavigate();
  const [compareIds, setCompareIds] = useState([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);
  const [inquiryProgramme, setInquiryProgramme] = useState(undefined);
  const [leadModalMode, setLeadModalMode] = useState(null);
  const [returnOrderId, setReturnOrderId] = useState('');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const oid = params.get('order_id');
    if (oid) {
      setReturnOrderId(oid);
      const cleanUrl = window.location.pathname + window.location.hash;
      window.history.replaceState({}, document.title, cleanUrl);
    }
  }, []);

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

  const handleSelectForSyllabus = () => {
    navigate('/academy');
    setTimeout(() => {
      const el = document.getElementById('syllabus');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 150);
  };

  return (
    <div id="top">
      <ScrollToTopOnRoute />
      <SiteHeader
        onOpenInquiry={(prog) => setInquiryProgramme(prog)}
        onOpenLead={(mode) => setLeadModalMode(mode)}
      />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              onOpenInquiry={(prog) => setInquiryProgramme(prog)}
              onOpenLead={(mode) => setLeadModalMode(mode)}
            />
          }
        />
        <Route
          path="/about"
          element={<AboutPage onOpenLead={(mode) => setLeadModalMode(mode)} />}
        />
        <Route
          path="/services/:slug"
          element={
            <ServiceDetailPage
              onOpenInquiry={(prog) => setInquiryProgramme(prog)}
              onOpenLead={(mode) => setLeadModalMode(mode)}
            />
          }
        />
        <Route
          path="/academy"
          element={
            <AcademyPage
              onPreRegister={(prog) => setInquiryProgramme(prog)}
              compareIds={compareIds}
              onToggleCompare={handleToggleCompare}
              onOpenCompare={() => setIsCompareOpen(true)}
            />
          }
        />
        <Route path="/careers" element={<CareersPortal />} />
        <Route path="/careers/admin" element={<AdminDashboard />} />
        <Route path="/employers" element={<EmployersPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <SiteFooter />
      <FloatingWhatsAppButton />

      {isCompareOpen && (
        <CompareModal
          programmes={comparedProgrammes}
          onClose={() => setIsCompareOpen(false)}
          onSelectForSyllabus={handleSelectForSyllabus}
        />
      )}

      {inquiryProgramme !== undefined && (
        <InquiryModal
          programmes={PROGRAMMES}
          initialProgramme={inquiryProgramme}
          onClose={() => setInquiryProgramme(undefined)}
        />
      )}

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
