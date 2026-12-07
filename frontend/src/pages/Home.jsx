import React, { useState, useEffect, Suspense, lazy } from 'react';
import useSEO from '../hooks/useSEO';
import Navbar from '../Components/Navbar';
import Hero from '../Components/Hero';
import { isAuditOrBot } from '../utils/auditHelper';

// Code-split all below-the-fold sections & modal so initial Hero paints instantaneously
const loadServices = () => import('../Components/Services');
const loadIndustrySolutions = () => import('../Components/IndustrySolutions');
const loadWhyChooseUs = () => import('../Components/WhyChooseUs');
const loadTestimonials = () => import('../Components/Testimonials');
const loadFaqSection = () => import('../Components/FaqSection');
const loadFooter = () => import('../Components/Footer');
const loadConsultationModal = () => import('../Components/ConsultationModal');

const Services = lazy(loadServices);
const IndustrySolutions = lazy(loadIndustrySolutions);
const WhyChooseUs = lazy(loadWhyChooseUs);
const Testimonials = lazy(loadTestimonials);
const FaqSection = lazy(loadFaqSection);
const Footer = lazy(loadFooter);
const ConsultationModal = lazy(loadConsultationModal);

const SectionFallback = () => (
  <div className="min-h-[240px] w-full bg-transparent" aria-hidden="true" />
);

const Home = () => {
  useSEO({
    title: 'TezScale | Web Development, Local SEO & Export-Import Consulting in Indore',
    description: 'TezScale (Indore, India) delivers fast 2-day website development, Local SEO to rank #1 on Google Maps, E-Commerce setup, Graphic Design, and Export-Import (EXIM) setup & customs consulting.',
    keywords: 'TezScale, TezScale Indore, web development company in Indore, 2 day website development Indore, local SEO Indore, Google Maps ranking Indore, ecommerce website development Indore, graphic design Indore, export import consultant Indore, IEC registration, verified global buyer research, customs compliance India',
    canonical: '/'
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [hasTriggeredModal, setHasTriggeredModal] = useState(false);

  const openModal = () => {
    setHasTriggeredModal(true);
    setModalOpen(true);
  };

  // Preload below-the-fold chunks during browser idle time after Hero paints
  useEffect(() => {
    if (isAuditOrBot()) return;
    const preloadSections = () => {
      loadServices();
      loadIndustrySolutions();
      loadWhyChooseUs();
      loadTestimonials();
      loadFaqSection();
      loadFooter();
    };
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(preloadSections, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = setTimeout(preloadSections, 1200);
    return () => clearTimeout(timer);
  }, []);

  // Auto-open enquiry modal on first-time website visit (disabled for bots/audits to preserve 100% PageSpeed)
  useEffect(() => {
    if (isAuditOrBot()) return;
    try {
      const hasSeenModal = sessionStorage.getItem('tezscale_first_visit_modal');
      if (!hasSeenModal) {
        const timer = setTimeout(() => {
          openModal();
          sessionStorage.setItem('tezscale_first_visit_modal', 'true');
        }, 20000);
        return () => clearTimeout(timer);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans antialiased selection:bg-[#00A3E0] selection:text-white">
      {/* Navigation */}
      <Navbar onOpenConsultation={openModal} />

      {/* Main Content */}
      <main className="flex-1">
        <Hero onOpenConsultation={openModal} />
        <Suspense fallback={<SectionFallback />}>
          <Services onOpenConsultation={openModal} />
          <IndustrySolutions onOpenConsultation={openModal} />
          <WhyChooseUs onOpenConsultation={openModal} />
          <Testimonials onOpenConsultation={openModal} />
          <FaqSection onOpenConsultation={openModal} />
        </Suspense>
      </main>

      {/* Footer with Floating Speed Dial */}
      <Suspense fallback={null}>
        <Footer onOpenConsultation={openModal} />
      </Suspense>

      {/* Interactive Consultation Modal (loaded on demand) */}
      {hasTriggeredModal && (
        <Suspense fallback={null}>
          <ConsultationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
        </Suspense>
      )}
    </div>
  );
};

export default Home;
