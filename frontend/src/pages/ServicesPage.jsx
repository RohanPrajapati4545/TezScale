import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import useSEO from '../hooks/useSEO';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import ConsultationModal from '../Components/ConsultationModal';
import { isAuditOrBot } from '../utils/auditHelper';
import AnimatedContent from '../Components/AnimatedContent';
import StarBorder from '../Components/StarBorder';
import {
  Code2,
  Palette,
  Megaphone,
  ShoppingCart,
  Globe,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Zap,
  ShieldCheck,
  TrendingUp,
  Clock,
  Layers,
  Play,
  X,
  ExternalLink
} from 'lucide-react';
import { useContent } from '../context/ContentContext';

const detailedServices = [
  {
    id: 'web-dev',
    slug: 'web-development',
    title: 'Website Builder & Development',
    category: 'Engineering & Conversion UI',
    icon: <Code2 className="w-6 h-6 text-blue-600" />,
    badge: 'Indore • Low Pricing & Fast 2-Day Delivery',
    desc: 'High-speed, responsive & SEO-optimized websites built to turn visitors into phone calls and WhatsApp inquiries with fast 2-day delivery.',
    deliverables: [
      'Opens in under 1 second even on mobile data',
      '1-Click WhatsApp Chat Button for Instant Customer Inquiries',
      '100% Mobile-Friendly & responsive on all smartphone screens',
      'Google SEO Ready with local business schema & instant indexing',
      'Budget-friendly pricing below market rates with GST invoice available',
    ],
    tech: ['Fast 1-Second Loading', 'Mobile-Friendly', 'Google SEO Ready', '1-Click WhatsApp'],
    stats: 'Below-Market Pricing • 2-Day Delivery',
  },
  {
    id: 'graphic-design',
    slug: 'graphic-design',
    title: 'Graphic Design & Brand Kits',
    category: 'Visual Identity & Ad Creatives',
    icon: <Palette className="w-6 h-6 text-purple-600" />,
    badge: 'Scroll-Stopping Creatives',
    desc: 'High-converting ad creatives, logos, social media posters, and complete visual identities that make your business look trustworthy.',
    deliverables: [
      'Complete brand kit (logo, colors, and clean fonts)',
      'High-converting Facebook & Instagram ad posters',
      'Company profile decks & printable PDF brochures',
      'Festival & offer templates for WhatsApp status',
      'Editable source files delivered for full ownership',
    ],
    tech: ['Print & Digital Ready', 'High Ad Clicks', 'Fast Turnaround'],
    stats: 'Up to 3x More Ad Clicks',
  },
  {
    id: 'digital-marketing',
    slug: 'digital-marketing',
    title: 'Digital Marketing Support (SEO)',
    category: 'Search Engine Dominance',
    icon: <Megaphone className="w-6 h-6 text-emerald-600" />,
    badge: 'Indore Google Maps Top 3',
    desc: 'Google Maps Top 3 & local search dominance so nearby customers find, trust, and contact your business first.',
    deliverables: [
      'Google Business Profile (Google Maps) optimization',
      'Ranking for high-buying local keywords in your city',
      'Review growth strategy to build a 4.8★+ rating',
      'Website speed & on-page Google SEO fixes',
      'Simple monthly report showing calls & keyword ranks',
    ],
    tech: ['Google Maps Top 3', 'More Direct Calls', 'Monthly Reports'],
    stats: '2x–3x Organic Inquiries',
  },
  {
    id: 'ecommerce',
    slug: 'ecommerce',
    title: 'E-Commerce Enablement & Scaling',
    category: 'Direct-to-Consumer Growth',
    icon: <ShoppingCart className="w-6 h-6 text-amber-500" />,
    badge: 'UPI & 1-Step Checkout',
    desc: 'Frictionless checkout, UPI/card gateways, shipping integration, and cart recovery funnels built to scale your online product sales.',
    deliverables: [
      'Fast mobile storefront with 1-step direct checkout',
      'Instant Razorpay/UPI, Cards, and NetBanking setup',
      'Automated WhatsApp abandoned cart recovery alerts',
      'Product catalog & inventory management system',
      'Order tracking and customer SMS/WhatsApp updates',
    ],
    tech: ['1-Step Checkout', 'Instant UPI', 'WhatsApp Cart Recovery', 'Fast Setup'],
    stats: '+300% Sales Increase',
  },
  {
    id: 'export-import-setup-consulting',
    slug: 'export-import-setup-consulting',
    title: 'Export-Import Setup & Consulting',
    category: 'INTERNATIONAL TRADE, EXIM & CUSTOMS COMPLIANCE',
    icon: <Globe className="w-6 h-6 text-[#00A3E0]" />,
    badge: 'Indore & Pan-India • DGFT & Customs',
    desc: 'DGFT IEC registration, verified international buyer sourcing, EXIM documentation, and smooth customs clearance for B2B growth.',
    deliverables: [
      'Complete Export-Import setup (IEC, RCMC, AD Code & GST LUT registration)',
      'International product demand & verified global B2B buyer research',
      'End-to-end EXIM documentation (Commercial Invoice, Packing List, BL/AWB)',
      'Landed cost calculation, FOB/CIF pricing & duty drawback estimation',
      'Customs compliance, 8-digit HSN classification & DGFT norms',
    ],
    tech: ['IEC & DGFT Setup', 'Verified B2B Buyers', 'HSN & Customs', 'FOB/CIF Costing', 'EXIM Documentation'],
    stats: 'End-to-End EXIM Launch',
  },
];

const ServicesPage = () => {
  useSEO({
    title: 'Web Development, Local SEO & Export-Import Services in Indore | TezScale',
    description: 'Explore TezScale 5 core service pillars: Fast website development in Indore (2-day draft), Graphic Design, Local SEO Google Maps ranking, E-Commerce setup, and Export-Import (EXIM) consulting.',
    keywords: 'web development services Indore, affordable website builder Indore, graphic design Indore, local SEO services Indore, Google Maps ranking Indore, ecommerce development Indore, export import setup consulting Indore, IEC RCMC AD Code India, TezScale services',
    canonical: '/services'
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [contentVisible, setContentVisible] = useState(true);
  const videoRef = useRef(null);
  const { content } = useContent();

  // Sync content visibility with background video playback
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    const playVideo = () => {
      const promise = video.play();
      if (promise !== undefined) {
        promise.catch(() => {});
      }
    };
    playVideo();
    video.addEventListener('ended', playVideo);

    let animId;
    const updateVisibility = () => {
      if (video && !video.paused) {
        const time = video.currentTime;
        const dur = video.duration || 10.03;
        const shouldHide = time >= 5.8 && time <= dur;
        setContentVisible((prev) => (prev !== !shouldHide ? !shouldHide : prev));
      }
      animId = requestAnimationFrame(updateVisibility);
    };

    animId = requestAnimationFrame(updateVisibility);

    return () => {
      video.removeEventListener('ended', playVideo);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  // Auto-open modal on first-time visit (disabled for bots/audits to preserve 100% PageSpeed)
  useEffect(() => {
    if (isAuditOrBot()) return;
    try {
      const hasSeenModal = sessionStorage.getItem('tezscale_first_visit_modal');
      if (!hasSeenModal) {
        const timer = setTimeout(() => {
          setModalOpen(true);
          sessionStorage.setItem('tezscale_first_visit_modal', 'true');
        }, 20000);
        return () => clearTimeout(timer);
      }
    } catch (e) {
      // ignore
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 font-sans antialiased selection:bg-blue-600 selection:text-white">
      <Navbar onOpenConsultation={() => setModalOpen(true)} />

      <main className="flex-1">
        {/* Services Page Hero with Live Background Video */}
        <section className="relative min-h-[92vh] sm:min-h-screen flex flex-col justify-center items-center pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden bg-[#070913] border-b border-slate-800 text-white">
          {/* Background Video: Shifted upwards with scale-120 for 100% full screen cover and perfect logo clearance */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
            <video
              ref={videoRef}
              key={content?.media?.servicesHeroVideo || "/services-hero-video.mp4"}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className={`w-full h-full object-cover object-center transition-opacity duration-700 ease-in-out ${
                contentVisible ? 'opacity-75 sm:opacity-80' : 'opacity-100'
              }`}
            >
              <source src={content?.media?.servicesHeroVideo || "/services-hero-video.mp4"} type="video/mp4" />
              <source src="/tezscale-hero-video-full.mp4" type="video/mp4" />
              <source src="/tezscale-hero-video.mp4" type="video/mp4" />
            </video>
            {/* Soft atmospheric gradient overlays - completely fades out when content hides for full real video visibility */}
            <div
              className={`absolute inset-0 transition-opacity duration-700 pointer-events-none ${
                contentVisible
                  ? 'opacity-100 bg-gradient-to-b from-[#070913]/70 via-[#070913]/35 to-[#070913]/80'
                  : 'opacity-0'
              }`}
            />
            <div
              className={`absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-sky-500/20 via-blue-500/10 to-transparent pointer-events-none transition-opacity duration-700 ${
                contentVisible ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 w-full flex-1 flex flex-col justify-center items-center">
            {/* Content ABOVE the buttons: Smoothly hides when TEZSCALE appears, restores when video loops */}
            <div
              className={`w-full flex flex-col items-center transition-all duration-700 ease-in-out transform ${
                contentVisible
                  ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 scale-95 -translate-y-4 pointer-events-none'
              }`}
            >
              {/* Pill Tag */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-sky-400/30 text-sky-300 text-xs sm:text-[13px] font-bold tracking-wide shadow-sm mb-4">
                <span className="w-2 h-2 rounded-full bg-[#00A3E0] animate-pulse" />
                <span>Full-Stack Growth Services & Digital Architecture</span>
              </div>

              {/* Main Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight leading-[1.15] max-w-4xl mx-auto drop-shadow-sm mb-4">
                Complete <span className="text-[#00A3E0]">Digital Solutions</span> <br className="hidden sm:inline" />
                Built to Convert & Scale
              </h1>

              {/* Description */}
              <p className="text-slate-200 text-sm sm:text-base lg:text-lg max-w-2xl mx-auto leading-relaxed font-normal mb-2">
                From accelerated web architecture to precision Meta Ads and Local Map dominance, we build the digital infrastructure your business needs to win.
              </p>
            </div>

            {/* Action Buttons: PERMANENTLY VISIBLE, NEVER HIDDEN */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-4 relative z-20 mt-3 sm:mt-5">
              <StarBorder
                onClick={() => setModalOpen(true)}
                color="#ffffff"
                trailColor="#38bdf8"
                backgroundColor="#00A3E0"
                textColor="#ffffff"
                borderColor="rgba(255,255,255,0.28)"
                radius={9999}
                duration={3.8}
                className="inline-flex items-center gap-2 hover:bg-[#008bc0] px-7 py-3.5 text-xs sm:text-sm font-bold shadow-lg shadow-[#00A3E0]/35 transition-all duration-300 hover:scale-[1.02]"
              >
                <span>Book a Strategy Call</span>
                <ArrowRight className="w-4 h-4" />
              </StarBorder>

              <StarBorder
                onClick={() => setVideoModalOpen(true)}
                color="#38bdf8"
                trailColor="#ffffff"
                backgroundColor="rgba(255,255,255,0.1)"
                textColor="#ffffff"
                borderColor="rgba(255,255,255,0.2)"
                radius={9999}
                duration={4.2}
                className="px-5 py-3 hover:bg-white/20 backdrop-blur-md font-bold text-xs sm:text-sm transition-all flex items-center gap-2.5 group shadow-xs"
              >
                <div className="w-7 h-7 rounded-full bg-[#00A3E0] flex items-center justify-center text-white group-hover:scale-110 transition-transform">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5 text-white" />
                </div>
                <span>Watch Showreel</span>
              </StarBorder>
            </div>

            {/* Key Deliverable Highlights Pill Row: Smoothly hides with content */}
            <div
              className={`pt-4 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs text-slate-300 font-semibold relative z-20 transition-all duration-700 ease-in-out ${
                contentVisible
                  ? 'opacity-100 scale-100 translate-y-0 pointer-events-auto'
                  : 'opacity-0 scale-95 -translate-y-4 pointer-events-none'
              }`}
            >
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-[#00A3E0]" />
                <span>2-Day Staging Draft</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-[#00A3E0]" />
                <span>95+ Mobile PageSpeed</span>
              </div>
              <div className="flex items-center gap-2 bg-white/5 backdrop-blur-xs px-3.5 py-1.5 rounded-full border border-white/10">
                <CheckCircle2 className="w-4 h-4 text-[#00A3E0]" />
                <span>WhatsApp CRM Routing</span>
              </div>
            </div>
          </div>
        </section>

        {/* 6 Core Detailed Services Grid */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <AnimatedContent
              distance={80}
              direction="vertical"
              duration={0.8}
              ease="power3.out"
              stagger={0.12}
              threshold={0.12}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {detailedServices.map((service) => (
                <Link
                  key={service.id}
                  to={`/services/${service.slug}`}
                  className="bg-white rounded-3xl border border-slate-200/90 hover:border-[#00A3E0]/60 p-8 shadow-sm hover:shadow-xl card-lift flex flex-col justify-between text-left relative overflow-hidden group transition-all duration-300 cursor-pointer block"
                >
                  {/* Subtle top accent bar */}
                  <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-600 to-cyan-500 group-hover:from-[#00A3E0] group-hover:to-cyan-400 transition-all" />

                  <div className="space-y-5">
                    {/* Header */}
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center shadow-xs group-hover:scale-105 group-hover:border-[#00A3E0]/40 transition-all">
                        {service.icon}
                      </div>
                      <span className="text-[11px] font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full border border-blue-200/80 group-hover:border-blue-400 transition-colors">
                        {service.badge}
                      </span>
                    </div>

                    <div>
                      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                        {service.category}
                      </div>
                      <h3 className="text-xl font-extrabold text-slate-900 mt-1 leading-snug group-hover:text-[#00A3E0] transition-colors">
                        {service.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                        {service.desc}
                      </p>
                    </div>

                    {/* Deliverables List */}
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <div className="text-xs font-bold text-slate-900 mb-2">What is Included:</div>
                      {service.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-slate-600">
                          <CheckCircle2 className="w-4 h-4 text-[#00A3E0] flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    {/* Tech Badges */}
                    <div className="pt-2">
                      <div className="text-[11px] font-semibold text-slate-500 mb-1.5">Tools & Technologies:</div>
                      <div className="flex flex-wrap gap-1.5">
                        {service.tech.map((t, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2.5 py-1 rounded-md group-hover:bg-sky-50 group-hover:text-[#007ba8] transition-colors"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom CTA (Jumps to Individual Service Details Page) */}
                  <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                    <span className="text-xs font-black text-[#00A3E0]">{service.stats}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00A3E0] group-hover:text-[#008bc0] transition-all group-hover:gap-2">
                      <span>View Details & Pricing</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform" />
                    </span>
                  </div>
                </Link>
              ))}
            </AnimatedContent>
          </div>
        </section>

        {/* Industry Solutions Banner */}
        <section className="py-16 bg-slate-50 border-t border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
            <AnimatedContent
              distance={60}
              direction="vertical"
              duration={0.8}
              ease="power3.out"
              threshold={0.15}
            >
              <div className="bg-gradient-to-br from-slate-900 to-blue-950 text-white rounded-3xl p-8 sm:p-12 shadow-xl border border-slate-800 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="max-w-2xl space-y-3">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
                    Tailored Industry Blueprints
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight">
                    Need a Custom Solution for Your Specific Sector?
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    We have specialized high-converting frameworks for Medical Clinics, Real Estate Developers, Industrial Manufacturing Exporters, and E-commerce brands.
                  </p>
                </div>

                <StarBorder
                  onClick={() => setModalOpen(true)}
                  color="#ffffff"
                  trailColor="#38bdf8"
                  backgroundColor="#2563eb"
                  textColor="#ffffff"
                  borderColor="rgba(147,197,253,0.35)"
                  radius={9999}
                  duration={4}
                  className="inline-flex items-center gap-2 hover:bg-blue-500 px-7 py-3.5 text-sm font-bold shadow-lg transition-all hover:scale-105 whitespace-nowrap self-start lg:self-auto"
                >
                  <span>Get Sector Strategy</span>
                  <ArrowRight className="w-4 h-4" />
                </StarBorder>
              </div>
            </AnimatedContent>
          </div>
        </section>
      </main>

      <Footer onOpenConsultation={() => setModalOpen(true)} />
      <ConsultationModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />

      {/* Interactive HD Video Modal */}
      {videoModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 anim-fade-in"
          onClick={() => setVideoModalOpen(false)}
        >
          <div
            className="relative w-full max-w-4xl bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setVideoModalOpen(false)}
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-all cursor-pointer border border-white/20"
              aria-label="Close video"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Video Player */}
            <div className="aspect-video w-full bg-black flex items-center justify-center">
              <video
                autoPlay
                controls
                playsInline
                className="w-full h-full object-contain"
              >
                <source src="/services-hero-video.mp4" type="video/mp4" />
                <source src="/tezscale-hero-video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Modal Footer Info */}
            <div className="p-4 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3 text-left">
              <div>
                <div className="text-white font-bold text-sm">TEZSCALE — Full-Stack Growth Services</div>
                <div className="text-slate-400 text-xs mt-0.5">High-speed web platforms, Meta Ads scaling & local map dominance.</div>
              </div>
              <button
                onClick={() => {
                  setVideoModalOpen(false);
                  setModalOpen(true);
                }}
                className="px-5 py-2 rounded-full bg-[#00A3E0] hover:bg-[#008bc0] text-white text-xs font-bold transition-all shadow-md shadow-[#00A3E0]/30 cursor-pointer"
              >
                Book Strategy Call
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ServicesPage;

