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

const ROUTE_SEO = {
  '/': {
    title: 'VITALIS-GENQUANTAA | Healthcare HR, Recruitment, Career Academy & AI Solutions',
    description:
      'Empowering Healthcare. Connecting Talent. Transforming Careers. End-to-End HR Services, Healthcare Recruitment, Career Development Academy, and AI & IT Solutions at T-Hub, Hyderabad.',
  },
  '/about': {
    title: 'About VITALIS-GENQUANTAA | Vision, Mission & Approach',
    description:
      'Learn how VITALIS-GENQUANTAA bridges hospitals, healthcare professionals, and emerging technology across India from T-Hub, Hyderabad.',
  },
  '/services/hr': {
    title: 'End-to-End HR Services & Outsourcing | VITALIS-GENQUANTAA',
    description:
      'HR consulting, payroll operations, policy compliance, employee engagement, and performance management tailored for healthcare institutions and enterprises.',
  },
  '/services/healthcare-recruitment': {
    title: 'Healthcare Recruitment & Clinical Staffing | VITALIS-GENQUANTAA',
    description:
      'Connecting hospitals, clinics, and diagnostic centres with qualified doctors, nurses, allied health specialists, and hospital administrators.',
  },
  '/services/ai-it': {
    title: 'Healthcare AI & IT Solutions | VITALIS-GENQUANTAA',
    description:
      'AI-driven HR automation, healthcare IT staffing, digital transformation, and healthcare technology consulting.',
  },
  '/academy': {
    title: 'VITALIS Academy | 9 Healthcare AI, Data, EHR & IoT Programmes (2026–2027)',
    description:
      'Explore 3 Specialised 90-day Programmes and 6 Professional 45-day Certifications in Healthcare AI, Machine Learning, Data Science, EHR/FHIR, Medical IoT, and Cloud Cybersecurity.',
  },
  '/careers': {
    title: 'Careers & Open Healthcare / AI Roles | VITALIS-GENQUANTAA',
    description:
      'Browse open clinical, nursing, diagnostics, hospital operations, and healthcare AI positions across CuraQuantis clinics and partner hospitals.',
  },
  '/employers': {
    title: 'Partner With Us — Employer Registration | VITALIS-GENQUANTAA',
    description:
      'Register your hospital or enterprise hiring and HR outsourcing requirements with VITALIS-GENQUANTAA.',
  },
  '/contact': {
    title: 'Contact Us | VITALIS-GENQUANTAA (T-Hub, Hyderabad)',
    description:
      'Reach VITALIS-GENQUANTAA at T-Hub Hyderabad, careers@vitalisgenquantaa.com, or WhatsApp +91 7036955133.',
  },
};

function ScrollToTopOnRoute() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const meta = ROUTE_SEO[pathname] || ROUTE_SEO['/'];
    document.title = meta.title;
    const descTag = document.querySelector('meta[name="description"]');
    if (descTag) descTag.setAttribute('content', meta.description);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `https://vitalis-academy.vercel.app${pathname === '/' ? '/' : pathname}`);
    }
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
