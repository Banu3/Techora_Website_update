import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronUp, ChevronRight, MapPin, Mail, Phone, Clock } from 'lucide-react';
import { useSiteContent } from '../context/SiteContentContext';

function CircleChevron() {
  return (
    <span className="footer-chevron-badge" aria-hidden="true">
      <ChevronRight size={10} strokeWidth={2.6} />
    </span>
  );
}

export default function Footer() {
  const { t } = useSiteContent();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleFooterClick = (e) => {
    const anchor = e.target.closest('a[href]');
    if (!anchor) return;
    if (anchor.getAttribute('target') === '_blank') return;
    const href = anchor.getAttribute('href') || '';
    if (href.startsWith('mailto:') || href.startsWith('tel:')) return;
    if (href.includes('#terms') || href.includes('#cookies')) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
  };

  return (
    <footer
      onClick={handleFooterClick}
      style={{
        width: '100%',
        maxWidth: '100%',
        overflowX: 'hidden',
        backgroundColor: '#FFFFFF',
        color: '#334155',
        borderTop: '1px solid #E2E8F0',
      }}
    >
      {/* =========================================================================
          1. MAIN 5-COLUMN EDITORIAL WHITE FOOTER
          ========================================================================= */}
      <div style={{ paddingTop: '60px', paddingBottom: '48px' }}>
        <div className="container">
          <div className="footer-five-columns">
            {/* Column 1: Brand Identity, Summary & Social Links */}
            <div className="footer-col footer-col-brand">
              <Link
                to="/"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '14px',
                  textDecoration: 'none',
                  marginBottom: '20px',
                }}
                aria-label="TECHORA Consultant Home"
              >
                <div
                  style={{
                    width: '44px',
                    height: '44px',
                    background: 'linear-gradient(145deg, #2FA4E7 0%, #0369A1 100%)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#FFFFFF',
                    fontWeight: 800,
                    fontSize: '1.35rem',
                    fontFamily: 'var(--font-heading)',
                    boxShadow: '0 6px 14px rgba(15, 127, 196, 0.24)',
                    flexShrink: 0,
                  }}
                >
                  T
                </div>

                <span
                  aria-hidden="true"
                  style={{ width: '1px', height: '34px', backgroundColor: '#CBD5E1', flexShrink: 0 }}
                />

                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.28rem',
                      fontWeight: 800,
                      letterSpacing: '0.04em',
                      color: '#0B1F3A',
                      lineHeight: 1,
                    }}
                  >
                    TECHORA
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.68rem',
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.2em',
                      color: '#0F7FC4',
                      marginTop: '4px',
                    }}
                  >
                    Consultant
                  </div>
                </div>
              </Link>

              <p
                style={{
                  fontSize: '0.875rem',
                  lineHeight: 1.65,
                  color: '#334155',
                  marginBottom: '18px',
                }}
              >
                {t(
                  'global.shortDescription',
                  'Institutional advisory network advising market-leading corporations, boards, and high-growth enterprises on executive search, workforce planning, and statutory payroll governance.'
                )}
              </p>

              <div className="footer-heading-rule" style={{ marginBottom: '18px' }} />

              {/* Clean Circular Social Icons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                <a
                  href="https://www.linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label="TECHORA on LinkedIn"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                  </svg>
                </a>

                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label="TECHORA on X"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>

                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label="TECHORA on YouTube"
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>

                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-btn"
                  aria-label="TECHORA on Instagram"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div className="footer-col footer-col-bordered">
              <div className="footer-col-header">
                <h4 className="footer-col-title">Quick Links</h4>
                <div className="footer-heading-rule" />
              </div>

              <ul className="footer-link-list">
                <li>
                  <Link to="/" className="footer-nav-link">
                    <CircleChevron />
                    <span>Home</span>
                  </Link>
                </li>
                <li>
                  <Link to="/profile/about-us" className="footer-nav-link">
                    <CircleChevron />
                    <span>About Us</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="footer-nav-link">
                    <CircleChevron />
                    <span>Our Services</span>
                  </Link>
                </li>
                <li>
                  <Link to="/clients" className="footer-nav-link">
                    <CircleChevron />
                    <span>Our Clients</span>
                  </Link>
                </li>
                <li>
                  <Link to="/expertise/industries" className="footer-nav-link">
                    <CircleChevron />
                    <span>Expertise</span>
                  </Link>
                </li>
                <li>
                  <Link to="/careers" className="footer-nav-link">
                    <CircleChevron />
                    <span>Career Page</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Our Services */}
            <div className="footer-col footer-col-bordered">
              <div className="footer-col-header">
                <h4 className="footer-col-title">Our Services</h4>
                <div className="footer-heading-rule" />
              </div>

              <ul className="footer-link-list">
                <li>
                  <Link to="/services/recruitment" className="footer-nav-link">
                    <CircleChevron />
                    <span>Recruitment Solutions</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services/payroll" className="footer-nav-link">
                    <CircleChevron />
                    <span>Payroll Management</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services#recruitment" className="footer-nav-link">
                    <CircleChevron />
                    <span>Permanent Recruitment</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services#recruitment" className="footer-nav-link">
                    <CircleChevron />
                    <span>Temp &amp; Contract Staffing</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services#recruitment" className="footer-nav-link">
                    <CircleChevron />
                    <span>Leadership Hiring</span>
                  </Link>
                </li>
                <li>
                  <Link to="/services#payroll" className="footer-nav-link">
                    <CircleChevron />
                    <span>Payroll Processing</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 4: Corporate Profile */}
            <div className="footer-col footer-col-bordered">
              <div className="footer-col-header">
                <h4 className="footer-col-title">Corporate Profile</h4>
                <div className="footer-heading-rule" />
              </div>

              <ul className="footer-link-list">
                <li>
                  <Link to="/profile/about-us" className="footer-nav-link">
                    <CircleChevron />
                    <span>About Us</span>
                  </Link>
                </li>
                <li>
                  <Link to="/profile/our-legacy" className="footer-nav-link">
                    <CircleChevron />
                    <span>Our Legacy</span>
                  </Link>
                </li>
                <li>
                  <Link to="/profile/leadership" className="footer-nav-link">
                    <CircleChevron />
                    <span>Our Leadership Team</span>
                  </Link>
                </li>
                <li>
                  <Link to="/expertise/industries" className="footer-nav-link">
                    <CircleChevron />
                    <span>Industry Expertise</span>
                  </Link>
                </li>
                <li>
                  <Link to="/partner-with-us" className="footer-nav-link">
                    <CircleChevron />
                    <span>Partner With Us</span>
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 5: Contact Us */}
            <div className="footer-col footer-col-bordered">
              <div className="footer-col-header">
                <h4 className="footer-col-title">Contact Us</h4>
                <div className="footer-heading-rule" />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', fontSize: '0.86rem' }}>
                {/* Location: Chennai */}
                <div style={{ display: 'flex', gap: '11px', alignItems: 'flex-start' }}>
                  <MapPin size={17} color="#0F7FC4" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <div style={{ fontWeight: 700, color: '#0B1F3A', marginBottom: '2px' }}>
                      Chennai
                    </div>
                    <div style={{ color: '#475569', lineHeight: 1.5, fontSize: '0.83rem' }}>
                      Tamil Nadu, India
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div style={{ display: 'flex', gap: '11px', alignItems: 'center' }}>
                  <Mail size={16} color="#0F7FC4" style={{ flexShrink: 0 }} />
                  <a
                    href={`mailto:${t('global.email', 'mandates@techora.consulting')}`}
                    className="footer-contact-link"
                  >
                    {t('global.email', 'mandates@techora.consulting')}
                  </a>
                </div>

                {/* Phone */}
                <div style={{ display: 'flex', gap: '11px', alignItems: 'center' }}>
                  <Phone size={16} color="#0F7FC4" style={{ flexShrink: 0 }} />
                  <a
                    href={`tel:${t('global.phone', '+91 22 4978 2000')}`}
                    className="footer-contact-link"
                  >
                    {t('global.phone', '+91 22 4978 2000')}
                  </a>
                </div>

                {/* Working Hours */}
                <div style={{ display: 'flex', gap: '11px', alignItems: 'flex-start' }}>
                  <Clock size={16} color="#0F7FC4" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span style={{ color: '#475569', lineHeight: 1.5, fontSize: '0.83rem' }}>
                    {t('global.workingHours', 'Monday – Friday: 9:00 AM – 6:30 PM IST')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          2. BOTTOM GOVERNANCE & COPYRIGHT BAR (PURE WHITE + BLUE HAIRLINE)
          ========================================================================= */}
      <div className="container">
        <div
          style={{
            borderTop: '1px solid #93C5FD',
            padding: '22px 0',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '16px',
            fontSize: '0.84rem',
            color: '#0B1F3A',
          }}
        >
          <div style={{ fontWeight: 500, color: '#0B1F3A' }}>
            &copy; 2026 TECHORA Consultant. All Rights Reserved.
          </div>

          <div
            className="footer-legal-links"
            style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}
          >
            <Link to="/privacy" className="footer-strip-link">
              Privacy Policy
            </Link>
            <span aria-hidden="true" style={{ color: '#94A3B8' }}>|</span>
            <Link to="/privacy#terms" className="footer-strip-link">
              Terms &amp; Conditions
            </Link>
            <span aria-hidden="true" style={{ color: '#94A3B8' }}>|</span>
            <Link to="/privacy#cookies" className="footer-strip-link">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>

      {/* =========================================================================
          3. FLOATING BACK-TO-TOP BUTTON
          ========================================================================= */}
      <button
        type="button"
        onClick={scrollToTop}
        className={`back-to-top-btn ${showBackToTop ? 'visible' : ''}`}
        aria-label="Back to top"
      >
        <ChevronUp size={20} />
      </button>

      <style>{`
        .footer-five-columns {
          display: grid;
          grid-template-columns: 1.2fr 0.88fr 1.05fr 1.02fr 1.15fr;
          align-items: stretch;
        }
        .footer-col {
          padding: 4px 24px;
        }
        .footer-col-brand {
          padding-left: 0;
          padding-right: 28px;
        }
        .footer-col:last-child {
          padding-right: 0;
        }
        .footer-col-bordered {
          border-left: 1px solid #CBD5E1;
        }
        .footer-col-header {
          margin-bottom: 18px;
        }
        .footer-col-title {
          font-family: var(--font-heading);
          font-size: 1.05rem;
          font-weight: 800;
          color: #0B1F3A;
          margin: 0 0 8px 0;
          letter-spacing: -0.01em;
        }
        .footer-heading-rule {
          width: 36px;
          height: 2.5px;
          background-color: #0F7FC4;
          border-radius: 2px;
        }
        .footer-social-btn {
          width: 34px;
          height: 34px;
          border-radius: 9999px;
          border: 1px solid #93C5FD;
          color: #0F7FC4;
          background-color: #FFFFFF;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          transition: all 0.2s ease;
        }
        .footer-social-btn:hover {
          background-color: #0F7FC4;
          border-color: #0F7FC4;
          color: #FFFFFF;
          transform: translateY(-2px);
          box-shadow: 0 6px 14px rgba(15, 127, 196, 0.22);
        }
        .footer-link-list {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }
        .footer-nav-link {
          color: #1E293B;
          text-decoration: none;
          font-size: 0.875rem;
          font-weight: 500;
          line-height: 1.4;
          display: inline-flex;
          align-items: center;
          gap: 9px;
          transition: color 0.2s ease, transform 0.2s ease;
        }
        .footer-chevron-badge {
          width: 16px;
          height: 16px;
          border-radius: 9999px;
          border: 1.25px solid #38BDF8;
          color: #0F7FC4;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
        }
        .footer-nav-link:hover {
          color: #0F7FC4;
          transform: translateX(3px);
        }
        .footer-nav-link:hover .footer-chevron-badge {
          background-color: #0F7FC4;
          border-color: #0F7FC4;
          color: #FFFFFF;
        }
        .footer-contact-link {
          color: #1E293B;
          text-decoration: none;
          font-weight: 500;
          font-size: 0.85rem;
          transition: color 0.2s ease;
          word-break: break-word;
        }
        .footer-contact-link:hover {
          color: #0F7FC4;
        }
        .footer-strip-link {
          color: #0B1F3A;
          text-decoration: none;
          font-weight: 500;
          transition: color 0.2s ease;
        }
        .footer-strip-link:hover {
          color: #0F7FC4;
        }
        @media (max-width: 1200px) {
          .footer-five-columns {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 36px 24px;
          }
          .footer-col {
            padding: 4px 16px;
          }
          .footer-col:nth-child(4) {
            border-left: none;
            padding-left: 0;
          }
        }
        @media (max-width: 768px) {
          .footer-five-columns {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .footer-col,
          .footer-col-brand {
            padding: 0;
            border-left: none;
          }
          .footer-legal-links {
            padding-bottom: 12px;
          }
        }
      `}</style>
    </footer>
  );
}
