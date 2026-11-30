import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import {
  ArrowRight,
  Shield,
  CheckCircle,
  Building,
  ChevronRight,
  ChevronDown,
  Users,
  Calculator,
  Clock,
  Lock,
  Award,
  FileText,
  CheckCircle2,
  HelpCircle,
  Briefcase,
  ShieldCheck,
  Zap,
  Target,
  TrendingUp,
  Handshake,
  Search,
} from 'lucide-react';
import ServiceIcon from '../components/ServiceIcon';
import EnquiryModal from '../components/EnquiryModal';

const RECRUITMENT_IMAGES = {
  'permanent-recruitment': '/images/services/executive-talent.webp',
  'temp-contract-staffing': '/images/services/srv-rec-2-real.jpg',
  'bulk-hiring': '/images/services/workforce-advisory.webp',
  'executive-search': '/images/services/srv-rec-3-real.jpg',
  'leadership-hiring': '/images/services/srv-rec-3-real.jpg',
  'campus-recruitment': '/images/services/srv-rec-6-real.jpg',
  'candidate-sourcing': '/images/services/recruitment-sourcing-real.jpg',
  'niche-talent-acquisition': '/images/services/srv-rec-4-real.jpg',
  'lateral-hiring': '/images/services/srv-rec-5-real.jpg',
  'interview-scheduling': '/images/services/recruitment-interview-band-real.jpg',
  'recruitment-process-outsourcing': '/images/services/srv-rec-1-real.jpg',
};

const RECRUITMENT_PHOTO_POOL = [
  '/images/services/executive-talent.webp',
  '/images/services/srv-rec-2-real.jpg',
  '/images/services/workforce-advisory.webp',
  '/images/services/srv-rec-3-real.jpg',
  '/images/services/srv-rec-6-real.jpg',
  '/images/services/recruitment-sourcing-real.jpg',
  '/images/services/recruitment-interview-band-real.jpg',
  '/images/services/srv-rec-4-real.jpg',
  '/images/services/srv-rec-5-real.jpg',
  '/images/services/srv-rec-1-real.jpg',
  '/images/services/recruitment-subpage-real.jpg',
  '/images/services/recruitment-requirements-real.jpg',
];

const PAYROLL_IMAGES = {
  'payroll-processing': '/images/services/payroll-hero-real.jpg',
  'salary-disbursement': '/images/services/payroll-governance.webp',
  'payslip-generation': '/images/services/srv-pay-1-real.jpg',
  'attendance-leave': '/images/services/payroll-subpage-real.jpg',
  'pf-esi-support': '/images/services/srv-pay-4-real.jpg',
  'payroll-reports': '/images/services/srv-pay-5-real.jpg',
  'full-final-settlement': '/images/services/srv-pay-6-real.jpg',
};

const PAYROLL_PHOTO_POOL = [
  '/images/services/payroll-hero-real.jpg',
  '/images/services/payroll-governance.webp',
  '/images/services/srv-pay-1-real.jpg',
  '/images/services/payroll-subpage-real.jpg',
  '/images/services/srv-pay-4-real.jpg',
  '/images/services/srv-pay-5-real.jpg',
  '/images/services/srv-pay-6-real.jpg',
  '/images/services/srv-pay-3-real.jpg',
  '/images/services/payroll-records-real.jpg',
];

function matchServicePhoto(srv, kind) {
  const id = (srv.id || '').toLowerCase();
  const title = (srv.title || '').toLowerCase();
  const map = kind === 'recruitment' ? RECRUITMENT_IMAGES : PAYROLL_IMAGES;
  if (map[srv.id]) return map[srv.id];

  if (kind === 'recruitment') {
    if (title.includes('permanent') || id.includes('permanent')) return '/images/services/executive-talent.webp';
    if (title.includes('temp') || title.includes('contract')) return '/images/services/srv-rec-2-real.jpg';
    if (title.includes('bulk') || title.includes('volume')) return '/images/services/workforce-advisory.webp';
    if (title.includes('executive') || title.includes('leadership')) return '/images/services/srv-rec-3-real.jpg';
    if (title.includes('campus') || title.includes('fresher')) return '/images/services/srv-rec-6-real.jpg';
    if (title.includes('sourc') || title.includes('screen')) return '/images/services/recruitment-sourcing-real.jpg';
    if (title.includes('interview') || title.includes('schedul')) return '/images/services/recruitment-interview-band-real.jpg';
    if (title.includes('tech') || title.includes('niche')) return '/images/services/srv-rec-4-real.jpg';
    if (title.includes('lateral')) return '/images/services/srv-rec-5-real.jpg';
    if (title.includes('rpo') || title.includes('outsourc')) return '/images/services/srv-rec-1-real.jpg';
  } else {
    if (title.includes('processing')) return '/images/services/payroll-hero-real.jpg';
    if (title.includes('salary') || title.includes('disbursement')) return '/images/services/payroll-governance.webp';
    if (title.includes('payslip')) return '/images/services/srv-pay-1-real.jpg';
    if (title.includes('attendance') || title.includes('leave')) return '/images/services/payroll-subpage-real.jpg';
    if (title.includes('pf') || title.includes('esi') || title.includes('statutory')) return '/images/services/srv-pay-4-real.jpg';
    if (title.includes('report') || title.includes('documentation')) return '/images/services/srv-pay-5-real.jpg';
    if (title.includes('settlement') || title.includes('final')) return '/images/services/srv-pay-6-real.jpg';
  }
  return null;
}

function assignUniqueServiceImages(list, kind) {
  const pool = kind === 'recruitment' ? RECRUITMENT_PHOTO_POOL : PAYROLL_PHOTO_POOL;
  const used = new Set();

  return list.map((srv, idx) => {
    const isLegacyAi = srv.image && /\/srv-.*\.webp$/i.test(srv.image);
    const customReal = srv.image && !isLegacyAi && !used.has(srv.image) ? srv.image : null;
    const preferred = matchServicePhoto(srv, kind);

    let chosen = null;
    if (preferred && !used.has(preferred)) {
      chosen = preferred;
    } else if (customReal) {
      chosen = customReal;
    } else {
      chosen = pool.find((img) => !used.has(img)) || pool[idx % pool.length];
    }

    used.add(chosen);
    return { ...srv, resolvedImage: chosen };
  });
}

const DEFAULT_RECRUITMENT = [
  {
    id: 'permanent-recruitment',
    line: 'RECRUITMENT',
    title: 'Permanent Recruitment',
    description: 'Hiring qualified professionals for long-term positions.',
    icon: 'UserCheck',
    image: '/images/services/executive-talent.webp',
    order_index: 1,
  },
  {
    id: 'temp-contract-staffing',
    line: 'RECRUITMENT',
    title: 'Temporary & Contract Staffing',
    description: 'Providing skilled professionals for temporary and project-based requirements.',
    icon: 'Clock',
    image: '/images/services/srv-rec-2-real.jpg',
    order_index: 2,
  },
  {
    id: 'leadership-hiring',
    line: 'RECRUITMENT',
    title: 'Leadership Hiring',
    description: 'Identifying experienced professionals for managerial and leadership roles.',
    icon: 'Briefcase',
    image: '/images/services/srv-rec-3-real.jpg',
    order_index: 3,
  },
  {
    id: 'niche-talent-acquisition',
    line: 'RECRUITMENT',
    title: 'Niche Talent Acquisition',
    description: 'Attracting specialized professionals with expertise for unique and hard-to-fill positions.',
    icon: 'Target',
    image: '/images/services/srv-rec-4-real.jpg',
    order_index: 4,
  },
  {
    id: 'lateral-hiring',
    line: 'RECRUITMENT',
    title: 'Lateral Hiring',
    description: 'Recruiting experienced professionals to meet specific business requirements.',
    icon: 'TrendingUp',
    image: '/images/services/recruitment-sourcing-real.jpg',
    order_index: 5,
  },
  {
    id: 'recruitment-process-outsourcing',
    line: 'RECRUITMENT',
    title: 'Recruitment Process Outsourcing (RPO)',
    description: 'End-to-end recruitment lifecycle management and talent acquisition outsourcing.',
    icon: 'Layers',
    image: '/images/services/workforce-advisory.webp',
    order_index: 6,
  },
];

const DEFAULT_PAYROLL = [
  {
    id: 'payroll-processing',
    line: 'PAYROLL',
    title: 'Payroll Processing',
    description: 'Accurate and timely monthly payroll calculation and execution.',
    icon: 'Calculator',
    image: '/images/services/payroll-hero-real.jpg',
    order_index: 1,
  },
  {
    id: 'salary-disbursement',
    line: 'PAYROLL',
    title: 'Salary Calculation & Disbursement',
    description: 'Managing salary components, deductions, and employee payment coordination.',
    icon: 'Coins',
    image: '/images/services/payroll-governance.webp',
    order_index: 2,
  },
  {
    id: 'attendance-leave',
    line: 'PAYROLL',
    title: 'Attendance & Leave Management',
    description: 'Tracking employee attendance, leave records, and payroll inputs.',
    icon: 'CalendarCheck',
    image: '/images/services/payroll-subpage-real.jpg',
    order_index: 3,
  },
  {
    id: 'pf-esi-support',
    line: 'PAYROLL',
    title: 'PF & ESI Support',
    description: 'Supporting PF and ESI enrollment, contribution calculations, and compliance documentation.',
    icon: 'ShieldCheck',
    image: '/images/services/srv-pay-4-real.jpg',
    order_index: 4,
  },
  {
    id: 'payroll-reports',
    line: 'PAYROLL',
    title: 'Payroll Reports & Documentation',
    description: 'Generating audit-ready payroll reports, employee salary registers, and documentation.',
    icon: 'FileSpreadsheet',
    image: '/images/services/srv-pay-5-real.jpg',
    order_index: 5,
  },
  {
    id: 'full-final-settlement',
    line: 'PAYROLL',
    title: 'Full & Final Settlement',
    description: 'Managing final salary calculations, deductions, and employee exit settlement documentation.',
    icon: 'CheckCircle2',
    image: '/images/services/srv-pay-6-real.jpg',
    order_index: 6,
  },
];

export default function Services({ onOpenConsultModal }) {
  const location = useLocation();

  // Active practice: 'recruitment' | 'payroll'
  const [activePractice, setActivePractice] = useState(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash;
      const search = window.location.search;
      if (hash === '#payroll' || search.includes('line=payroll')) return 'payroll';
    }
    return 'recruitment';
  });

  const services = {
    recruitment: DEFAULT_RECRUITMENT,
    payroll: DEFAULT_PAYROLL,
  };

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState('Permanent Recruitment');
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Set document title and meta description
  useEffect(() => {
    document.title = `${activePractice === 'recruitment' ? 'Recruitment Services' : 'Payroll Services'} | TECHORA Consultant`;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = 'End-to-end recruitment and payroll solutions built on compliance, discretion and accountability.';
  }, [activePractice]);

  // Sync tab with URL hash or search params
  useEffect(() => {
    const hash = location.hash;
    const search = location.search;
    if (hash === '#payroll' || search.includes('line=payroll')) {
      setActivePractice('payroll');
    } else if (hash === '#recruitment' || search.includes('line=recruitment')) {
      setActivePractice('recruitment');
    }
  }, [location.hash, location.search, location.pathname]);

  const handleSelectPractice = (practiceKey) => {
    setActivePractice(practiceKey);
    setOpenFaqIndex(0);
    const newHash = `#${practiceKey}`;
    if (window.history.pushState) {
      window.history.pushState(null, '', newHash);
    } else {
      window.location.hash = newHash;
    }
    const sectionEl = document.getElementById(practiceKey);
    if (sectionEl) {
      sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleOpenEnquiry = (serviceTitle) => {
    setSelectedService(serviceTitle || (activePractice === 'recruitment' ? 'Permanent Recruitment' : 'Payroll Processing'));
    setModalOpen(true);
  };

  const allServicesList = [
    ...services.recruitment.map((s) => ({ ...s, line: 'RECRUITMENT' })),
    ...services.payroll.map((s) => ({ ...s, line: 'PAYROLL' })),
  ];

  return (
    <div style={{ backgroundColor: 'var(--white)', color: 'var(--navy-900)' }}>
      {/* =====================================================================
          PAGE HEADER (With dynamic practice-specific background image)
          ===================================================================== */}
      <section
        style={{
          position: 'relative',
          backgroundColor: '#FAF8F5',
          minHeight: 'clamp(460px, 52vh, 560px)',
          display: 'flex',
          alignItems: 'center',
          backgroundImage: `linear-gradient(90deg, rgba(250, 248, 245, 0.98) 0%, rgba(250, 248, 245, 0.93) 48%, rgba(250, 248, 245, 0.65) 75%, rgba(250, 248, 245, 0.22) 100%), url(${activePractice === 'payroll' ? '/images/services/srv-pay-2-real.jpg' : '/images/services/recruitment-hero-real.jpg'
            })`,
          backgroundPosition: 'right center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          borderBottom: '1px solid var(--line)',
          padding: '100px 0',
          transition: 'background-image 0.3s ease',
          overflow: 'hidden',
        }}
      >
        <div className="container" style={{ width: '100%', position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '800px' }}>
            <h1
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.4rem, 4.8vw, 3.4rem)',
                fontWeight: 700,
                color: 'var(--navy-900)',
                lineHeight: 1.15,
                margin: '0 0 14px 0',
                letterSpacing: '-0.02em',
              }}
            >
              {activePractice === 'recruitment' ? 'Beyond Hiring. Shaping Future Leaders.' : 'Simplifying Payroll. Strengthening Workforce Management.'}
            </h1>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.6vw, 1.1875rem)',
                color: 'var(--ink)',
                lineHeight: 1.6,
                margin: 0,
                fontWeight: 400,
                maxWidth: '680px',
              }}
            >
              {activePractice === 'recruitment'
                ? 'We go beyond filling positions to identify quality professionals with the skills, experience, and leadership potential to drive business growth.'
                : 'We deliver reliable payroll solutions that simplify salary processing, statutory compliance, employee records, and workforce administration.'}
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================================
          VIEW 1: RECRUITMENT SERVICES ONLY
          ===================================================================== */}
      {activePractice === 'recruitment' && (
        <section
          id="recruitment"
          style={{
            padding: '72px 0 96px 0',
            borderBottom: '1px solid var(--line)',
            scrollMarginTop: '80px',
          }}
        >
          <div className="container">
            {/* Practice Header & Introduction */}
            <div style={{ maxWidth: '880px', marginBottom: '40px' }}>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2rem, 3.4vw, 2.75rem)',
                  color: 'var(--navy-900)',
                  fontWeight: 700,
                  margin: '0 0 14px 0',
                  letterSpacing: '-0.01em',
                }}
              >
                Recruitment Services
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--ink)', lineHeight: 1.65, margin: 0 }}>
                We provide strategic recruitment solutions tailored to each organization's hiring needs. Our approach focuses on identifying and attracting quality professionals who bring the right expertise, demonstrate leadership potential, strengthen teams, and contribute to long-term business growth.
              </p>
            </div>

            {/* Value-Add Enhancement: Recruitment Practice KPI Performance Strip */}
            <div className="kpi-strip-grid">
              {[
                {
                  icon: Clock,
                  metric: '14 Days',
                  title: 'Average Shortlisting Time',
                  desc: 'Faster hiring, greater efficiency.',
                },
                {
                  icon: Target,
                  metric: '95%',
                  title: 'Placement Success Rate',
                  desc: 'Right talent, right fit.',
                },
                {
                  icon: Users,
                  metric: 'Quality-First',
                  title: 'Qualified Candidates',
                  desc: 'Skilled professionals for your growth.',
                },
                {
                  icon: Handshake,
                  metric: 'Client-Focused',
                  title: 'Client Satisfaction',
                  desc: 'A trusted hiring partner.',
                },
                {
                  icon: TrendingUp,
                  metric: 'Long-Term',
                  title: 'Retention Focus',
                  desc: 'Building lasting teams.',
                },
              ].map((kpi, idx) => {
                const IconComponent = kpi.icon;
                return (
                  <div
                    key={idx}
                    className="kpi-card-item"
                    style={{
                      backgroundColor: 'var(--white)',
                      border: '1px solid var(--line)',
                      borderRadius: '10px',
                      padding: '16px 14px',
                      display: 'flex',
                      flexDirection: 'row',
                      alignItems: 'center',
                      gap: '12px',
                      boxShadow: '0 2px 6px rgba(7, 20, 38, 0.03)',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                    }}
                  >
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        minWidth: '42px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(0, 102, 204, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#0066cc',
                        flexShrink: 0,
                      }}
                    >
                      <IconComponent size={21} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', minWidth: 0 }}>
                      <div
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: 'clamp(1.05rem, 1.22vw, 1.25rem)',
                          fontWeight: 800,
                          color: 'var(--navy-900)',
                          lineHeight: 1.15,
                          letterSpacing: '-0.01em',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {kpi.metric}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: '0.825rem',
                          fontWeight: 700,
                          color: 'var(--navy-900)',
                          lineHeight: 1.25,
                        }}
                      >
                        {kpi.title}
                      </div>
                      <div
                        style={{
                          fontSize: '0.74rem',
                          color: 'var(--ink)',
                          lineHeight: 1.35,
                        }}
                      >
                        {kpi.desc}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Responsive Card Grid: Recruitment Services with Unique Left Thumbnail Images */}
            <div className="recruitment-card-grid">
              {assignUniqueServiceImages(services.recruitment, 'recruitment').map((srv) => {
                const cardImg = srv.resolvedImage;
                return (
                  <div
                    key={srv.id}
                    className="recruitment-service-card"
                    onClick={() => handleOpenEnquiry(srv.title)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="recruitment-card-img-wrap">
                      <img
                        src={cardImg}
                        alt={srv.title}
                        loading="lazy"
                      />
                    </div>

                    <div className="recruitment-card-body">
                      <div>
                        <div
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(0, 102, 204, 0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#0066cc',
                            marginBottom: '10px',
                          }}
                        >
                          <ServiceIcon name={srv.icon} size={19} color="#0066cc" />
                        </div>

                        <h3
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.1rem',
                            color: 'var(--navy-900)',
                            fontWeight: 700,
                            margin: '0 0 6px 0',
                            lineHeight: 1.25,
                          }}
                        >
                          {srv.title}
                        </h3>

                        <p
                          style={{
                            fontSize: '0.8125rem',
                            color: 'var(--ink)',
                            lineHeight: 1.5,
                            margin: '0 0 16px 0',
                          }}
                        >
                          {srv.description}
                        </p>
                      </div>

                      <div>
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '0.8125rem',
                            fontWeight: 700,
                            color: 'var(--sky-600)',
                            textDecoration: 'none',
                            transition: 'gap 0.2s ease',
                          }}
                          className="enquire-cta-link"
                        >
                          <span>Enquire</span>
                          <ArrowRight size={14} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Finding the Right Talent. Building Stronger Teams. - Recruitment Process Flow */}
            <div
              style={{
                backgroundColor: 'var(--white)',
                border: '1px solid var(--line)',
                borderRadius: '12px',
                padding: '44px 36px',
                marginBottom: '64px',
                boxShadow: '0 2px 10px rgba(7, 20, 38, 0.02)',
              }}
            >
              {/* Header text from Image 1 */}
              <div style={{ maxWidth: '840px', marginBottom: '40px' }}>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: 'clamp(1.5rem, 2.5vw, 2.1rem)',
                    color: 'var(--navy-900)',
                    fontWeight: 700,
                    margin: '0 0 12px 0',
                    lineHeight: 1.25,
                    letterSpacing: '-0.01em',
                  }}
                >
                  Finding the Right Talent. Building Stronger Teams.
                </h3>
                <p
                  style={{
                    fontSize: 'clamp(0.9rem, 1.2vw, 1rem)',
                    color: 'var(--ink)',
                    lineHeight: 1.65,
                    margin: 0,
                  }}
                >
                  At Techora, we follow a structured recruitment process to connect businesses with the right professionals. From understanding hiring requirements to final candidate selection, we focus on quality, efficiency, and the right fit.
                </p>
              </div>

              {/* 4 Steps with double-circle icons and arrows */}
              <div className="process-flow-grid">
                {[
                  {
                    step: '01',
                    icon: FileText,
                    title: '01. Understand Requirements',
                    desc: "Understand the client's business needs, job roles and hiring expectations.",
                  },
                  {
                    step: '02',
                    icon: Search,
                    title: '02. Identify Talent',
                    desc: 'Find suitable candidates through relevant recruitment channels.',
                  },
                  {
                    step: '03',
                    icon: Users,
                    title: '03. Evaluate & Shortlist',
                    desc: 'Assess candidate skills, experience and suitability for the role.',
                  },
                  {
                    step: '04',
                    icon: Handshake,
                    title: '04. Connect & Hire',
                    desc: 'Coordinate interviews and support the selection and hiring process.',
                  },
                ].map((st, idx, arr) => {
                  const StepIcon = st.icon;
                  return (
                    <React.Fragment key={st.step}>
                      <div className="process-step-item">
                        <div className="process-step-circle-outer">
                          <div className="process-step-circle-inner">
                            <StepIcon size={22} color="#0066cc" />
                          </div>
                        </div>
                        <h4 className="process-step-title">{st.title}</h4>
                        <p className="process-step-desc">{st.desc}</p>
                      </div>
                      {idx < arr.length - 1 && (
                        <div className="process-step-arrow">
                          <ChevronRight size={22} color="#0066cc" />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </div>



            {/* Seamless Switcher Banner to Payroll Services */}
            <div
              style={{
                backgroundColor: '#F4EFEA',
                border: '1px solid var(--line)',
                borderRadius: '8px',
                padding: '24px 28px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, color: 'var(--navy-900)', fontSize: '1rem', marginBottom: '2px' }}>
                  Looking for Statutory Payroll &amp; Compliance Solutions?
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--ink)' }}>
                  Explore error-free salary calculation, PF &amp; ESI filing, payslip generation, and Full &amp; Final settlements.
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleSelectPractice('payroll')}
                className="btn-navy"
                style={{ padding: '10px 20px', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <span>Switch to Payroll Services</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          VIEW 2: PAYROLL SERVICES ONLY
          ===================================================================== */}
      {activePractice === 'payroll' && (
        <section
          id="payroll"
          style={{
            backgroundColor: '#FAF8F5',
            padding: '72px 0 96px 0',
            borderBottom: '1px solid var(--line)',
            scrollMarginTop: '80px',
          }}
        >
          <div className="container">
            {/* Practice Header & Introduction */}
            <div style={{ maxWidth: '880px', marginBottom: '40px' }}>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2rem, 3.4vw, 2.75rem)',
                  color: 'var(--navy-900)',
                  fontWeight: 700,
                  margin: '0 0 14px 0',
                  letterSpacing: '-0.01em',
                }}
              >
                Payroll Services
              </h2>
              <p style={{ fontSize: '1.05rem', color: 'var(--ink)', lineHeight: 1.65, margin: 0 }}>
                Techora provides structured payroll solutions to help businesses manage employee compensation accurately and efficiently. From monthly salary processing and payslip generation to statutory compliance, attendance management, and final settlements, we help simplify payroll administration.
              </p>
            </div>

            {/* Four Highlight Boxes: Payroll Core Pillars */}
            <div
              className="payroll-highlight-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: '16px',
                marginBottom: '48px',
              }}
            >
              {[
                {
                  icon: Calculator,
                  title: 'Accurate Payroll',
                  desc: 'Focus on precise salary calculations.',
                },
                {
                  icon: ShieldCheck,
                  title: 'Statutory Compliance',
                  desc: 'PF, ESI and applicable statutory support.',
                },
                {
                  icon: Clock,
                  title: 'Timely Processing',
                  desc: 'Structured monthly payroll cycles.',
                },
                {
                  icon: Lock,
                  title: 'Data Confidentiality',
                  desc: 'Secure handling of employee payroll information.',
                },
              ].map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={idx}
                    className="payroll-highlight-card"
                    style={{
                      backgroundColor: 'var(--white)',
                      border: '1px solid var(--line)',
                      borderRadius: '10px',
                      padding: '24px 22px',
                      boxShadow: '0 2px 6px rgba(7, 20, 38, 0.03)',
                      display: 'flex',
                      flexDirection: 'column',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                    }}
                  >
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '50%',
                        backgroundColor: 'rgba(5, 150, 105, 0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: '#059669',
                        marginBottom: '16px',
                      }}
                    >
                      <IconComponent size={21} />
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.125rem',
                        fontWeight: 700,
                        color: 'var(--navy-900)',
                        lineHeight: 1.25,
                        marginBottom: '8px',
                      }}
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        fontSize: '0.875rem',
                        color: 'var(--ink)',
                        lineHeight: 1.5,
                      }}
                    >
                      {item.desc}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Responsive Card Grid: Payroll Services with Unique Left Thumbnail Images */}
            <div className="payroll-card-grid">
              {assignUniqueServiceImages(services.payroll, 'payroll').map((srv) => {
                const cardImg = srv.resolvedImage;
                return (
                  <div
                    key={srv.id}
                    className="payroll-service-card"
                    onClick={() => handleOpenEnquiry(srv.title)}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="payroll-card-img-wrap">
                      <img
                        src={cardImg}
                        alt={srv.title}
                        loading="lazy"
                      />
                    </div>

                    <div className="payroll-card-body">
                      <div>
                        <div
                          style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(5, 150, 105, 0.08)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: '#059669',
                            marginBottom: '10px',
                          }}
                        >
                          <ServiceIcon name={srv.icon} size={19} color="#059669" />
                        </div>

                        <h3
                          style={{
                            fontFamily: 'var(--font-heading)',
                            fontSize: '1.1rem',
                            color: 'var(--navy-900)',
                            fontWeight: 700,
                            margin: '0 0 6px 0',
                            lineHeight: 1.25,
                          }}
                        >
                          {srv.title}
                        </h3>

                        <p
                          style={{
                            fontSize: '0.8125rem',
                            color: 'var(--ink)',
                            lineHeight: 1.5,
                            margin: '0 0 16px 0',
                          }}
                        >
                          {srv.description}
                        </p>
                      </div>

                      <div>
                        <div
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '0.8125rem',
                            fontWeight: 700,
                            color: '#059669',
                            textDecoration: 'none',
                            transition: 'gap 0.2s ease',
                          }}
                          className="payroll-enquire-cta-link"
                        >
                          <span>Enquire</span>
                          <ArrowRight size={14} />
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* "How We Work" 4-Step Strip for Payroll */}
            <div
              style={{
                backgroundColor: 'var(--white)',
                border: '1px solid var(--line)',
                borderRadius: '8px',
                padding: '36px 32px',
                marginBottom: '64px',
              }}
            >
              <div style={{ marginBottom: '24px' }}>
                <span
                  style={{
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    fontWeight: 700,
                    color: '#059669',
                  }}
                >
                  COMPLIANCE PIPELINE
                </span>
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.25rem',
                    color: 'var(--navy-900)',
                    fontWeight: 700,
                    margin: '4px 0 0 0',
                  }}
                >
                  How We Execute Monthly Payroll
                </h3>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                  gap: '24px',
                }}
              >
                {[
                  { step: '01', title: 'Collect Data', desc: 'Consolidate attendance logs, leave balances, variable incentives, and tax declarations.' },
                  { step: '02', title: 'Process', desc: 'Compute gross-to-net earnings, statutory deductions, TDS withholding, and PT liability.' },
                  { step: '03', title: 'Validate', desc: 'Perform multi-tier dual audit reconciliation and variance checks against previous cycles.' },
                  { step: '04', title: 'Disburse and Report', desc: 'Generate bank disbursement files, encrypted payslips, and monthly statutory challans.' },
                ].map((st) => (
                  <div key={st.step}>
                    <div
                      style={{
                        fontSize: '0.8125rem',
                        fontWeight: 800,
                        color: '#059669',
                        fontFamily: 'monospace',
                        marginBottom: '6px',
                      }}
                    >
                      STEP {st.step}
                    </div>
                    <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.05rem', color: 'var(--navy-900)', fontWeight: 700, margin: '0 0 6px 0' }}>
                      {st.title}
                    </h4>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--ink)', lineHeight: 1.55, margin: 0 }}>
                      {st.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Seamless Switcher Banner to Recruitment Services */}
            <div
              style={{
                backgroundColor: 'var(--white)',
                border: '1px solid var(--line)',
                borderRadius: '8px',
                padding: '24px 28px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: '16px',
              }}
            >
              <div>
                <div style={{ fontWeight: 700, color: 'var(--navy-900)', fontSize: '1rem', marginBottom: '2px' }}>
                  Looking for Talent Acquisition &amp; Executive Search?
                </div>
                <div style={{ fontSize: '0.8125rem', color: 'var(--ink)' }}>
                  Explore permanent recruitment, temporary staffing, high-volume bulk hiring, and executive leadership mandates.
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleSelectPractice('recruitment')}
                className="btn-navy"
                style={{ padding: '10px 20px', fontSize: '0.8125rem', display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <span>Switch to Recruitment Services</span>
                <ArrowRight size={14} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* =====================================================================
          CLOSING CTA BAND: TALENT & LEADERSHIP PANORAMA
          ===================================================================== */}
      <section
        style={{
          position: 'relative',
          backgroundColor: '#05163c',
          color: 'var(--white)',
          padding: '84px 0',
          backgroundImage: `linear-gradient(90deg, rgba(5, 22, 60, 0.98) 0%, rgba(5, 22, 60, 0.92) 42%, rgba(5, 22, 60, 0.60) 70%, rgba(5, 22, 60, 0.15) 100%), url(/images/services/services-cta-real.jpg)`,
          backgroundPosition: 'right center',
          backgroundSize: 'cover',
          backgroundRepeat: 'no-repeat',
          overflow: 'hidden',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ maxWidth: '680px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.1rem, 3.8vw, 2.9rem)',
                color: 'var(--white)',
                fontWeight: 700,
                margin: '0 0 14px 0',
                lineHeight: 1.18,
                letterSpacing: '-0.015em',
              }}
            >
              {activePractice === 'recruitment'
                ? 'Ready to Find the Right Talent?'
                : 'Need a Tailored Solution?'}
            </h2>

            <p
              style={{
                fontSize: 'clamp(1rem, 1.4vw, 1.15rem)',
                color: 'rgba(255, 255, 255, 0.9)',
                margin: '0 0 32px 0',
                lineHeight: 1.6,
                fontWeight: 400,
                maxWidth: '620px',
              }}
            >
              {activePractice === 'recruitment'
                ? "Let's connect your business with professionals who can make a difference."
                : "Discuss your organization's workforce planning or payroll compliance requirements with a senior practice director."}
            </p>

            <div>
              <Link
                to="/partner-with-us"
                className="btn-cta-pill"
                style={{
                  backgroundColor: 'var(--white)',
                  color: '#004085',
                  padding: '14px 34px',
                  borderRadius: '9999px',
                  fontSize: '1rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.15)',
                  transition: 'all 0.25s ease',
                }}
              >
                <span>Get in Touch</span>
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Enquiry Modal */}
      <EnquiryModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        preselectedService={selectedService}
        servicesList={allServicesList}
      />

      {/* Responsive & Hover style injection */}
      <style>{`
        .kpi-strip-grid {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          gap: 14px;
          margin-bottom: 56px;
        }
        @media (max-width: 1120px) {
          .kpi-strip-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        @media (max-width: 768px) {
          .kpi-strip-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 480px) {
          .kpi-strip-grid {
            grid-template-columns: 1fr;
          }
        }
        .kpi-card-item:hover {
          transform: translateY(-2px);
          border-color: rgba(0, 102, 204, 0.35) !important;
          box-shadow: 0 8px 16px -4px rgba(7, 20, 38, 0.08) !important;
        }
        .payroll-highlight-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 16px;
          margin-bottom: 48px;
        }
        @media (max-width: 1024px) {
          .payroll-highlight-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 580px) {
          .payroll-highlight-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .payroll-highlight-card:hover {
          transform: translateY(-2px);
          border-color: rgba(5, 150, 105, 0.4) !important;
          box-shadow: 0 8px 16px -4px rgba(7, 20, 38, 0.08) !important;
        }
        .recruitment-card-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 64px;
        }
        @media (max-width: 1060px) {
          .recruitment-card-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .recruitment-card-grid {
            grid-template-columns: 1fr;
          }
        }
        .recruitment-service-card {
          display: flex;
          flex-direction: row;
          background-color: var(--white);
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 6px 20px -6px rgba(7, 20, 38, 0.06);
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease;
        }
        .recruitment-service-card:hover {
          transform: translateY(-4px);
          border-color: rgba(2, 132, 199, 0.45) !important;
          box-shadow: 0 18px 36px -8px rgba(7, 20, 38, 0.12) !important;
        }
        .recruitment-service-card:hover .enquire-cta-link {
          gap: 10px !important;
          color: #0052cc !important;
        }
        .recruitment-card-img-wrap {
          width: 38%;
          min-width: 115px;
          max-width: 150px;
          position: relative;
          overflow: hidden;
          background-color: #f1f5f9;
        }
        .recruitment-card-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.35s ease;
        }
        .recruitment-service-card:hover .recruitment-card-img-wrap img {
          transform: scale(1.05);
        }
        .recruitment-card-body {
          flex: 1;
          padding: 20px 18px;
          display: flex;
          flex-direction: column;
          justifyContent: space-between;
          min-width: 0;
        }
        @media (max-width: 440px) {
          .recruitment-service-card {
            flex-direction: column;
          }
          .recruitment-card-img-wrap {
            width: 100%;
            max-width: none;
            height: 160px;
          }
        }
        .payroll-card-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 20px;
          margin-bottom: 64px;
        }
        @media (max-width: 1060px) {
          .payroll-card-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .payroll-card-grid {
            grid-template-columns: 1fr;
          }
        }
        .payroll-service-card {
          display: flex;
          flex-direction: row;
          background-color: var(--white);
          border: 1px solid #E2E8F0;
          border-radius: 14px;
          overflow: hidden;
          box-shadow: 0 6px 20px -6px rgba(7, 20, 38, 0.06);
          transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.28s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.25s ease;
        }
        .payroll-service-card:hover {
          transform: translateY(-4px);
          border-color: rgba(5, 150, 105, 0.45) !important;
          box-shadow: 0 18px 36px -8px rgba(7, 20, 38, 0.12) !important;
        }
        .payroll-service-card:hover .payroll-enquire-cta-link {
          gap: 10px !important;
          color: #047857 !important;
        }
        .payroll-card-img-wrap {
          width: 38%;
          min-width: 115px;
          max-width: 150px;
          position: relative;
          overflow: hidden;
          background-color: #f1f5f9;
        }
        .payroll-card-img-wrap img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.35s ease;
        }
        .payroll-service-card:hover .payroll-card-img-wrap img {
          transform: scale(1.05);
        }
        .payroll-card-body {
          flex: 1;
          padding: 20px 18px;
          display: flex;
          flex-direction: column;
          justifyContent: space-between;
          min-width: 0;
        }
        @media (max-width: 440px) {
          .payroll-service-card {
            flex-direction: column;
          }
          .payroll-card-img-wrap {
            width: 100%;
            max-width: none;
            height: 160px;
          }
        }
        .process-flow-grid {
          display: flex;
          align-items: flex-start;
          justifyContent: space-between;
          gap: 8px;
          position: relative;
        }
        .process-step-item {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          min-width: 0;
          padding: 0 4px;
        }
        .process-step-circle-outer {
          width: 72px;
          height: 72px;
          border-radius: 50%;
          background-color: rgba(0, 102, 204, 0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 18px;
          transition: transform 0.25s ease, background-color 0.25s ease;
        }
        .process-step-item:hover .process-step-circle-outer {
          transform: translateY(-3px);
          background-color: rgba(0, 102, 204, 0.15);
        }
        .process-step-circle-inner {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          background-color: #ffffff;
          border: 1.5px solid rgba(0, 102, 204, 0.25);
          box-shadow: 0 3px 8px rgba(0, 102, 204, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .process-step-arrow {
          display: flex;
          align-items: center;
          justify-content: center;
          padding-top: 25px;
          flex-shrink: 0;
        }
        .process-step-title {
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--navy-900);
          margin: 0 0 8px 0;
          line-height: 1.3;
        }
        .process-step-desc {
          font-size: 0.8125rem;
          color: var(--ink);
          line-height: 1.55;
          margin: 0;
        }
        @media (max-width: 860px) {
          .process-flow-grid {
            flex-wrap: wrap;
            justify-content: center;
            gap: 28px 16px;
          }
          .process-step-item {
            flex: 0 0 calc(50% - 20px);
          }
          .process-step-arrow {
            display: none;
          }
        }
        @media (max-width: 480px) {
          .process-step-item {
            flex: 0 0 100%;
          }
        }
        .btn-cta-pill:hover {
          transform: translateY(-2px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25) !important;
          background-color: #f8fafc !important;
          color: #002d72 !important;
        }
        .service-card-interactive:hover {
          transform: translateY(-4px);
          border-color: var(--sky-500) !important;
          box-shadow: 0 12px 24px -8px rgba(7, 20, 38, 0.08) !important;
        }
      `}</style>
    </div>
  );
}
