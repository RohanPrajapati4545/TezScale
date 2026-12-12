import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ROUTE_METADATA = {
  '/': {
    title: 'TezScale — Web Development, Local SEO & Export-Import Consulting in Indore',
    description: 'TezScale (Indore, India) is a digital growth & B2B consulting agency specializing in fast 2-day websites, Local SEO, E-Commerce, Graphic Design, and Export-Import (EXIM) setup & customs consulting.',
    keywords: 'TezScale, TezScale Indore, Shubham Karma, website development company in Indore, 2 day website development service India, local SEO services in Indore, Google Maps Top 3 ranking agency Indore, ecommerce website development Indore, graphic design and branding agency Indore, export import setup India, IEC registration, verified global buyer research, customs compliance India',
  },
  '/about': {
    title: 'About TezScale — Top Digital Marketing & Tech Agency in Indore',
    description: 'Learn about TezScale: Indore\'s growth architects and performance engineers building 0.8s ultra-fast websites, AI-powered lead funnels & high-ROAS Meta campaigns.',
    keywords: 'about TezScale, digital marketing agency Indore, website developer in Vijay Nagar Indore, IT and digital marketing company Super Corridor Indore, best SEO agency in Madhya Pradesh, full stack developers Indore, TezScale founder',
  },
  '/services': {
    title: 'Full-Stack Digital Growth Services & Solutions | TezScale Indore',
    description: 'Explore TezScale high-performance services: Fast Web Development (2-day draft), Google Maps Top 3 Local SEO, Meta Ads, WhatsApp Lead Funnels & Viral Reels.',
    keywords: 'digital marketing services in Indore, website development company in Indore, local SEO services in Indore, Meta ads agency in Indore, WhatsApp lead generation funnel agency India, Shopify store development agency in Indore, graphic design agency Indore',
  },
  '/portfolio': {
    title: 'Client Results & Case Studies | TezScale Indore',
    description: 'Real client results and ROI case studies across Medical Clinics, Real Estate, Industrial Manufacturing & D2C Brands scaled by TezScale in Indore and India.',
    keywords: 'digital marketing case studies Indore, clinic website design Indore, real estate digital marketing agency in Indore, industrial website development for exporters in India, ecommerce marketing agency India, TezScale results',
  },
  '/testimonials': {
    title: 'Client Testimonials & Endorsements | TezScale Indore',
    description: 'Verified reviews and 5-star testimonials from doctors, real estate brokers, and B2B manufacturing leaders who grew 3x with TezScale digital solutions.',
    keywords: 'TezScale reviews, digital marketing agency in Indore reviews, best SEO company in Indore testimonials, client endorsements TezScale',
  },
  '/contact': {
    title: 'Contact TezScale Indore — Get a Free Strategy Call & Audit',
    description: 'Schedule a free growth consultation and website audit with TezScale in Indore. Fast turnaround: 2-day live website drafts & ROI-driven ad campaigns.',
    keywords: 'contact TezScale, digital marketing agency in Vijay Nagar Indore, digital marketing agency near me in Indore, website development cost in Indore, digital marketing packages in Indore',
  },
  '/backoffice': {
    title: 'Backoffice Portal Login | TezScale Platform',
    description: 'Secure unified administration portal for TezScale platform management and lead monitoring.',
    keywords: 'TezScale backoffice, TezScale login, admin portal',
  },
  '/services/web-development': {
    title: 'Website Builder & Development | TezScale',
    description: 'Fast, mobile-ready business website development in Indore by TezScale. High-speed architecture, WhatsApp enquiry routing, local SEO schema & 2-day delivery.',
    keywords: 'website builder and development, web development company in Indore, fast website design agency in Indore, business website development India, TezScale',
  },
  '/services/digital-marketing': {
    title: 'Digital Marketing Support (Local SEO) | TezScale',
    description: 'Dominate Google Maps Top 3 rankings in Indore with TezScale. Local SEO, Google Business Profile optimization, keyword ranking & organic customer inquiries.',
    keywords: 'digital marketing support SEO, local SEO services in Indore, Google Maps Top 3 ranking agency Indore, Google Business Profile optimization, TezScale',
  },
  '/services/ecommerce': {
    title: 'E-Commerce Enablement & Scaling | TezScale',
    description: 'High-converting E-Commerce website development & online store setup in Indore by TezScale. 1-step checkout, UPI payment gateways & automated WhatsApp cart recovery.',
    keywords: 'ecommerce enablement and scaling, ecommerce website development company in Indore, Shopify store development, UPI payment gateway, TezScale',
  },
  '/services/export-import-setup-consulting': {
    title: 'Export-Import Setup & Consulting | TezScale',
    description: 'Complete B2B export-import consulting by TezScale: DGFT IEC registration, RCMC, AD Code, GST LUT, verified international buyer research, FOB/CIF costing & customs compliance.',
    keywords: 'export import setup consulting, export import consultant in Indore, IEC registration, RCMC, AD Code, GST LUT, verified global B2B buyer research, EXIM documentation, customs compliance India, TezScale',
  },
  '/services/graphic-design': {
    title: 'Graphic Design, Video Editing & Brand Kits | TezScale',
    description: 'Professional graphic design, video editing, motion graphics & brand kit agency in Indore by TezScale. Logos, ad creatives, commercial reels & visual brand identities.',
    keywords: 'graphic design and brand kits, video editing motion graphics Indore, logo and brand kit designer in Indore, ad creatives designer, TezScale',
  },
};

const RouteSEO = () => {
  const location = useLocation();

  useEffect(() => {
    const pathname = location.pathname;
    const meta = ROUTE_METADATA[pathname] || {
      title: 'TezScale — Digital Marketing & Web Development Agency in Indore',
      description: 'TezScale is Indore\'s premier performance marketing, SEO, and web development agency accelerating digital client growth.',
      keywords: 'TezScale, digital marketing agency in Indore, website development company in Indore, local SEO Indore',
    };

    // Update document.title
    document.title = meta.title;

    // Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', meta.description);

    // Update Meta Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.setAttribute('name', 'keywords');
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.setAttribute('content', meta.keywords);

    // Update Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    const fullUrl = `https://tez-scale-navy.vercel.app${pathname === '/' ? '' : pathname}`;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', fullUrl);

    // Update Open Graph Meta
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', fullUrl);

    let twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (twitterTitle) twitterTitle.setAttribute('content', meta.title);

    let twitterDesc = document.querySelector('meta[name="twitter:description"]');
    if (twitterDesc) twitterDesc.setAttribute('content', meta.description);
  }, [location.pathname]);

  return null;
};

export default RouteSEO;
