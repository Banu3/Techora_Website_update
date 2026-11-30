import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ChevronRight, Lock, Menu, X, ArrowRight, ShieldAlert } from 'lucide-react';
import LockedNavItem from './navigation/LockedNavItem';
import { features } from '../config/features';

export default function Navbar({ onOpenConsultModal }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null); // 'profile' | 'services' | 'expertise' | null
  const [clientsPromptOpen, setClientsPromptOpen] = useState(false);
  const [clientAccessKey, setClientAccessKey] = useState('');
  const [clientAccessError, setClientAccessError] = useState('');

  // Mobile Accordion state
  const [mobileAccordions, setMobileAccordions] = useState({
    profile: false,
    services: false,
    expertise: false,
  });

  const [isHovered, setIsHovered] = useState(false);

  const location = useLocation();
  const navRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const closeTimeoutRef = useRef(null);
  const lastEnterTimeRef = useRef(0);

  // Smooth hover entry and exit with grace period
  const handleDropdownEnter = (name) => {
    lastEnterTimeRef.current = Date.now();
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown(name);
  };

  const handleDropdownLeave = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
    }
    closeTimeoutRef.current = setTimeout(() => {
      setOpenDropdown(null);
    }, 220); // 220ms grace period prevents menu from closing while mouse travels down
  };

  // Safe click / touch toggle that prevents touch jitter
  const handleDropdownToggle = (name, e) => {
    e.stopPropagation();
    // If mouseenter triggered within last 250ms (common on touchscreens), keep it open
    if (Date.now() - lastEnterTimeRef.current < 250 && openDropdown === name) {
      return;
    }
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setOpenDropdown((prev) => (prev === name ? null : name));
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    };
  }, []);

  // Scroll detection (triggers as soon as user begins scrolling)
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Check if current page has a full-bleed hero
  const heroRoutes = [
    '/',
    '/partner-with-us',
    '/careers',
    '/profile/about-us',
    '/profile/our-legacy',
    '/profile/leadership',
    '/services/recruitment',
    '/services/payroll',
    '/expertise/industries',
    '/clients',
  ];
  const hasFullBleedHero = heroRoutes.some(
    (p) => location.pathname === p || (p !== '/' && location.pathname.startsWith(p))
  );

  // Active Glass State: Navy glass at top of full-bleed hero; frosted white on scroll > 24px, on hover/focus, or on non-hero pages
  const isNavyGlass = hasFullBleedHero && !scrolled && !isHovered && openDropdown === null && !mobileMenuOpen;

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  // Click / touch outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside, { passive: true });
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
    };
  }, []);

  // Keyboard navigation (Esc to close)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        setClientsPromptOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus trap for mobile menu
  useEffect(() => {
    if (mobileMenuOpen && mobileDrawerRef.current) {
      document.body.style.overflow = 'hidden';
      const focusable = mobileDrawerRef.current.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      if (focusable.length) focusable[0].focus();
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [mobileMenuOpen]);

  const toggleAccordion = (name) => {
    setMobileAccordions((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  const handleClientsSubmit = (e) => {
    e.preventDefault();
    if (!clientAccessKey.trim()) {
      setClientAccessError('Please enter your Corporate Client Access Key.');
      return;
    }
    setClientAccessError('Access restricted: Authorized client portal verification in progress.');
  };

  const isCurrent = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <>
      <header
        ref={navRef}
        className={`main-navbar ${scrolled ? 'scrolled' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={(e) => {
          if (navRef.current && !navRef.current.contains(e.relatedTarget)) {
            setIsHovered(false);
          }
        }}
        style={{
          position: 'sticky',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 1000,
          height: 'var(--nav-height)',
          display: 'flex',
          alignItems: 'center',
          background: scrolled
            ? 'linear-gradient(180deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.64) 100%)'
            : 'linear-gradient(180deg, rgba(255, 255, 255, 0.70) 0%, rgba(255, 255, 255, 0.52) 100%)',
          backdropFilter: 'blur(22px) saturate(190%)',
          WebkitBackdropFilter: 'blur(22px) saturate(190%)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.65)',
          boxShadow: scrolled
            ? '0 10px 30px -8px rgba(11, 31, 58, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.85)'
            : '0 6px 24px -4px rgba(11, 31, 58, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.75)',
          transition:
            'background 250ms ease, backdrop-filter 250ms ease, -webkit-backdrop-filter 250ms ease, box-shadow 250ms ease, height 300ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '100%' }}>
          {/* Logo: TECHORA wordmark */}
          <Link
            to="/"
            style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none' }}
            aria-label="TECHORA Consultant Home"
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '2rem',
                  fontWeight: 800,
                  letterSpacing: '0.02em',
                  color: '#0f172a',
                  lineHeight: 1,
                }}
              >
                TECHORA
              </span>
              <span
                style={{
                  display: 'inline-block',
                  width: '10px',
                  height: '10px',
                  backgroundColor: '#0066cc',
                  borderRadius: '2px',
                  boxShadow: '0 0 10px rgba(0, 102, 204, 0.5)',
                }}
              />
            </div>
            <span
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.84rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.24em',
                color: '#0066cc',
                marginTop: '4px',
              }}
            >
              Consultant
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            style={{ display: 'none', alignItems: 'center', gap: '38px', height: '100%' }}
            className="desktop-nav"
            aria-label="Main Navigation"
          >
            {/* Home */}
            <Link
              to="/"
              className={`nav-link-item ${isCurrent('/') ? 'active' : ''}`}
            >
              Home
            </Link>

            {/* Profile ▾ */}
            <div
              style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}
              onMouseEnter={() => handleDropdownEnter('profile')}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                type="button"
                onClick={(e) => handleDropdownToggle('profile', e)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleDropdownToggle('profile', e);
                  }
                }}
                className={`nav-link-item ${isCurrent('/profile') || isCurrent('/about-us') ? 'active' : ''} ${openDropdown === 'profile' ? 'menu-open' : ''}`}
                aria-expanded={openDropdown === 'profile'}
                aria-haspopup="true"
              >
                Profile <ChevronDown size={17} style={{ transform: openDropdown === 'profile' ? 'rotate(180deg)' : 'none', transition: 'transform 0.22s ease' }} />
              </button>

              <div
                className={`nav-dropdown-menu ${openDropdown === 'profile' ? 'dropdown-open' : ''}`}
                onMouseEnter={() => handleDropdownEnter('profile')}
                onMouseLeave={handleDropdownLeave}
              >
                <div className="dropdown-sky-bar" />
                <Link
                  to="/profile/about-us"
                  onClick={() => setOpenDropdown(null)}
                  className={`dropdown-item ${location.pathname.includes('about') ? 'active-dropdown-item' : ''}`}
                >
                  <span className="dropdown-item-title">About Us</span>
                  <ChevronRight size={16} className="dropdown-arrow" />
                </Link>
                {features.legacyEnabled ? (
                  <Link
                    to="/profile/our-legacy"
                    onClick={() => setOpenDropdown(null)}
                    className={`dropdown-item ${location.pathname.includes('legacy') ? 'active-dropdown-item' : ''}`}
                  >
                    <span className="dropdown-item-title">Our Legacy</span>
                    <ChevronRight size={16} className="dropdown-arrow" />
                  </Link>
                ) : (
                  <div
                    className="dropdown-item"
                    style={{
                      opacity: 0.7,
                      cursor: 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      pointerEvents: 'auto',
                      backgroundColor: 'transparent',
                    }}
                    title="Our Legacy - This section is currently locked"
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="dropdown-item-title" style={{ color: '#64748b' }}>Our Legacy</span>
                      <Lock size={13} color="#64748b" />
                    </div>
                    <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Locked
                    </span>
                  </div>
                )}
                {features.leadershipEnabled ? (
                  <Link
                    to="/profile/leadership"
                    onClick={() => setOpenDropdown(null)}
                    className={`dropdown-item ${location.pathname.includes('leadership') ? 'active-dropdown-item' : ''}`}
                  >
                    <span className="dropdown-item-title">Our Leadership Team</span>
                    <ChevronRight size={16} className="dropdown-arrow" />
                  </Link>
                ) : (
                  <div
                    className="dropdown-item"
                    style={{
                      opacity: 0.7,
                      cursor: 'not-allowed',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      pointerEvents: 'auto',
                      backgroundColor: 'transparent',
                    }}
                    title="Our Leadership Team - This section is currently locked"
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span className="dropdown-item-title" style={{ color: '#64748b' }}>Our Leadership Team</span>
                      <Lock size={13} color="#64748b" />
                    </div>
                    <span style={{ fontSize: '0.7rem', color: '#94a3b8', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                      Locked
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Services ▾ */}
            <div
              style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}
              onMouseEnter={() => handleDropdownEnter('services')}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                type="button"
                onClick={(e) => handleDropdownToggle('services', e)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleDropdownToggle('services', e);
                  }
                }}
                className={`nav-link-item ${isCurrent('/services') ? 'active' : ''} ${openDropdown === 'services' ? 'menu-open' : ''}`}
                aria-expanded={openDropdown === 'services'}
                aria-haspopup="true"
              >
                Services <ChevronDown size={17} style={{ transform: openDropdown === 'services' ? 'rotate(180deg)' : 'none', transition: 'transform 0.22s ease' }} />
              </button>

              <div
                className={`nav-dropdown-menu ${openDropdown === 'services' ? 'dropdown-open' : ''}`}
                onMouseEnter={() => handleDropdownEnter('services')}
                onMouseLeave={handleDropdownLeave}
              >
                <div className="dropdown-sky-bar" />
                <Link
                  to="/services#recruitment"
                  onClick={() => {
                    setOpenDropdown(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`dropdown-item ${location.pathname === '/services' && (location.hash === '#recruitment' || !location.hash) ? 'active-dropdown-item' : ''}`}
                >
                  <span className="dropdown-item-title">Recruitment</span>
                  <ChevronRight size={16} className="dropdown-arrow" />
                </Link>
                <Link
                  to="/services#payroll"
                  onClick={() => {
                    setOpenDropdown(null);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`dropdown-item ${location.pathname === '/services' && location.hash === '#payroll' ? 'active-dropdown-item' : ''}`}
                >
                  <span className="dropdown-item-title">Payroll</span>
                  <ChevronRight size={16} className="dropdown-arrow" />
                </Link>
              </div>
            </div>

            {/* Clients (Locked when features.clientsEnabled === false) */}
            <LockedNavItem isDark={isNavyGlass} />

            {/* Expertise ▾ */}
            <div
              style={{ position: 'relative', height: '100%', display: 'flex', alignItems: 'center' }}
              onMouseEnter={() => handleDropdownEnter('expertise')}
              onMouseLeave={handleDropdownLeave}
            >
              <button
                type="button"
                onClick={(e) => handleDropdownToggle('expertise', e)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleDropdownToggle('expertise', e);
                  }
                }}
                className={`nav-link-item ${isCurrent('/expertise') ? 'active' : ''} ${openDropdown === 'expertise' ? 'menu-open' : ''}`}
                aria-expanded={openDropdown === 'expertise'}
                aria-haspopup="true"
              >
                Expertise <ChevronDown size={17} style={{ transform: openDropdown === 'expertise' ? 'rotate(180deg)' : 'none', transition: 'transform 0.22s ease' }} />
              </button>

              <div
                className={`nav-dropdown-menu ${openDropdown === 'expertise' ? 'dropdown-open' : ''}`}
                onMouseEnter={() => handleDropdownEnter('expertise')}
                onMouseLeave={handleDropdownLeave}
              >
                <div className="dropdown-sky-bar" />
                <Link
                  to="/expertise/industries"
                  onClick={() => setOpenDropdown(null)}
                  className={`dropdown-item ${location.pathname.startsWith('/expertise/industries') ? 'active-dropdown-item' : ''}`}
                >
                  <span className="dropdown-item-title">Industries</span>
                  <ChevronRight size={16} className="dropdown-arrow" />
                </Link>
              </div>
            </div>

            {/* Career Page */}
            <Link
              to="/careers"
              className={`nav-link-item ${isCurrent('/careers') ? 'active' : ''}`}
            >
              Career Page
            </Link>
          </nav>

          {/* Right Aligned CTA: Partner With Us */}
          <div style={{ display: 'none', alignItems: 'center' }} className="desktop-cta">
            <Link
              to="/partner-with-us"
              className="btn-nav-glass"
              style={{ padding: '13px 28px', fontSize: '1rem', fontWeight: 700 }}
            >
              Partner With Us
            </Link>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '8px',
              color: '#0f172a',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              transition: 'color 250ms ease',
            }}
            className="mobile-nav-toggle"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Full-Height Slide-in Drawer with Frosted Glass Panel */}
        {mobileMenuOpen && (
          <div
            ref={mobileDrawerRef}
            className="mobile-drawer-glass"
            style={{
              position: 'fixed',
              top: 'var(--nav-height)',
              left: 0,
              width: '100%',
              height: 'calc(100vh - var(--nav-height))',
              backgroundColor: 'rgba(255, 255, 255, 0.94)',
              backdropFilter: 'blur(16px) saturate(160%)',
              WebkitBackdropFilter: 'blur(16px) saturate(160%)',
              borderTop: '1px solid var(--line)',
              zIndex: 1001,
              overflowY: 'auto',
              padding: '28px 24px 48px 24px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              animation: 'drawerSlide 0.22s ease-out forwards',
            }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Drawer"
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <Link
                to="/"
                style={{ fontSize: '1.15rem', fontWeight: 700, color: 'var(--navy-900)' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>

              {/* Profile Accordion */}
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '16px' }}>
                <button
                  type="button"
                  onClick={() => toggleAccordion('profile')}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: 'var(--navy-900)',
                  }}
                >
                  <span>Profile</span>
                  <ChevronDown size={18} style={{ transform: mobileAccordions.profile ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
                </button>
                {mobileAccordions.profile && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', padding: '12px 0 4px 12px' }}>
                    <Link
                      to="/profile/about-us"
                      onClick={() => setMobileMenuOpen(false)}
                      style={{
                        color: location.pathname.includes('about') ? 'var(--sky-500)' : 'var(--ink-600)',
                        fontWeight: location.pathname.includes('about') ? 700 : 500,
                        fontSize: '0.95rem',
                      }}
                    >
                      About Us
                    </Link>
                    {features.legacyEnabled ? (
                      <Link
                        to="/profile/our-legacy"
                        onClick={() => setMobileMenuOpen(false)}
                        style={{
                          color: location.pathname.includes('legacy') ? 'var(--sky-500)' : 'var(--ink-600)',
                          fontWeight: location.pathname.includes('legacy') ? 700 : 500,
                          fontSize: '0.95rem',
                        }}
                      >
                        Our Legacy
                      </Link>
                    ) : (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          color: '#64748b',
                          fontWeight: 500,
                          fontSize: '0.95rem',
                          opacity: 0.7,
                          cursor: 'not-allowed',
                          padding: '6px 0',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                          <span>Our Legacy</span>
                          <Lock size={13} color="#64748b" />
                        </span>
                        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#94a3b8' }}>
                          Locked
                        </span>
                      </div>
                    )}
                    {features.leadershipEnabled ? (
                      <Link
                        to="/profile/leadership"
                        onClick={() => setMobileMenuOpen(false)}
                        style={{
                          color: location.pathname.includes('leadership') ? 'var(--sky-500)' : 'var(--ink-600)',
                          fontWeight: location.pathname.includes('leadership') ? 700 : 500,
                          fontSize: '0.95rem',
                        }}
                      >
                        Our Leadership Team
                      </Link>
                    ) : (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          color: '#64748b',
                          fontWeight: 500,
                          fontSize: '0.95rem',
                          opacity: 0.7,
                          cursor: 'not-allowed',
                          padding: '6px 0',
                        }}
                      >
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                          <span>Our Leadership Team</span>
                          <Lock size={13} color="#64748b" />
                        </span>
                        <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: '#94a3b8' }}>
                          Locked
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Services Accordion */}
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '16px' }}>
                <button
                  type="button"
                  onClick={() => toggleAccordion('services')}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: 'var(--navy-900)',
                  }}
                >
                  <span>Services</span>
                  <ChevronDown size={18} style={{ transform: mobileAccordions.services ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
                </button>
                {mobileAccordions.services && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', padding: '12px 0 4px 12px' }}>
                    <Link
                      to="/services#recruitment"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      style={{
                        color: location.pathname === '/services' && (location.hash === '#recruitment' || !location.hash) ? 'var(--sky-500)' : 'var(--ink-600)',
                        fontWeight: location.pathname === '/services' && (location.hash === '#recruitment' || !location.hash) ? 700 : 500,
                        fontSize: '0.95rem',
                      }}
                    >
                      Recruitment
                    </Link>
                    <Link
                      to="/services#payroll"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      style={{
                        color: location.pathname === '/services' && location.hash === '#payroll' ? 'var(--sky-500)' : 'var(--ink-600)',
                        fontWeight: location.pathname === '/services' && location.hash === '#payroll' ? 700 : 500,
                        fontSize: '0.95rem',
                      }}
                    >
                      Payroll
                    </Link>
                  </div>
                )}
              </div>

              {/* Clients (Locked when features.clientsEnabled === false) */}
              <LockedNavItem isMobile={true} onCloseMobile={() => setMobileMenuOpen(false)} />

              {/* Expertise Accordion */}
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '16px' }}>
                <button
                  type="button"
                  onClick={() => toggleAccordion('expertise')}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontSize: '1.1rem',
                    fontWeight: 700,
                    color: 'var(--navy-900)',
                  }}
                >
                  <span>Expertise</span>
                  <ChevronDown size={18} style={{ transform: mobileAccordions.expertise ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s ease' }} />
                </button>
                {mobileAccordions.expertise && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', padding: '12px 0 4px 12px' }}>
                    <Link
                      to="/expertise/industries"
                      onClick={() => setMobileMenuOpen(false)}
                      style={{
                        color: location.pathname.startsWith('/expertise/industries') ? 'var(--sky-500)' : 'var(--ink-600)',
                        fontWeight: location.pathname.startsWith('/expertise/industries') ? 700 : 500,
                        fontSize: '0.95rem',
                      }}
                    >
                      Industries
                    </Link>
                  </div>
                )}
              </div>

              {/* Career Page */}
              <div style={{ borderTop: '1px solid var(--line)', paddingTop: '16px' }}>
                <Link
                  to="/careers"
                  style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--navy-900)' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Career Page
                </Link>
              </div>
            </div>

            <div style={{ marginTop: '36px', borderTop: '1px solid var(--line)', paddingTop: '24px' }}>
              <Link
                to="/partner-with-us"
                className="btn-navy"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                Partner With Us
              </Link>
            </div>
          </div>
        )}

        {/* Clients Locked Portal Dialog */}
        {clientsPromptOpen && (
          <div
            style={{
              position: 'fixed',
              inset: 0,
              width: '100%',
              height: '100%',
              backgroundColor: 'rgba(11, 31, 58, 0.7)',
              backdropFilter: 'blur(4px)',
              zIndex: 2000,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '20px',
            }}
            onClick={() => setClientsPromptOpen(false)}
          >
            <div
              style={{
                width: '100%',
                maxWidth: '460px',
                backgroundColor: 'var(--white)',
                borderRadius: '4px',
                padding: '32px',
                border: '1px solid var(--line)',
                boxShadow: '0 20px 40px rgba(11, 31, 58, 0.25)',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '36px', height: '36px', backgroundColor: 'var(--mist-50)', border: '1px solid var(--line)', borderRadius: '3px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Lock size={18} color="var(--sky-500)" />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.15rem', color: 'var(--navy-900)', fontWeight: 700 }}>Corporate Client Portal</h3>
                    <span style={{ fontSize: '0.75rem', color: 'var(--ink-600)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Encrypted Access</span>
                  </div>
                </div>
                <button type="button" onClick={() => setClientsPromptOpen(false)}>
                  <X size={20} color="var(--ink-600)" />
                </button>
              </div>

              <p style={{ fontSize: '0.875rem', color: 'var(--ink-600)', lineHeight: 1.6, marginBottom: '20px' }}>
                The TECHORA Client Management Portal provides confidential executive candidate rosters, ongoing mandate metrics, and payroll audit documentation for authorized enterprise partners.
              </p>

              <form onSubmit={handleClientsSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                <div>
                  <label htmlFor="clientKey" style={{ display: 'block', fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--navy-700)', marginBottom: '6px' }}>
                    Corporate Partner Access Key
                  </label>
                  <input
                    id="clientKey"
                    type="password"
                    placeholder="Enter your enterprise access token"
                    value={clientAccessKey}
                    onChange={(e) => { setClientAccessKey(e.target.value); setClientAccessError(''); }}
                    style={{
                      width: '100%',
                      padding: '12px 14px',
                      fontSize: '0.9rem',
                      border: '1px solid var(--line)',
                      borderRadius: '3px',
                      outline: 'none',
                    }}
                  />
                </div>

                {clientAccessError && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#DC2626', fontSize: '0.8125rem' }}>
                    <ShieldAlert size={14} />
                    <span>{clientAccessError}</span>
                  </div>
                )}

                <button type="submit" className="btn-navy" style={{ width: '100%', marginTop: '4px' }}>
                  Authenticate Client Access
                </button>
              </form>
            </div>
          </div>
        )}

        <style>{`
          .main-navbar {
            position: -webkit-sticky !important;
            position: sticky !important;
            top: 0 !important;
            left: 0 !important;
            right: 0 !important;
            width: 100% !important;
            z-index: 1000 !important;
            background: linear-gradient(180deg, rgba(255, 255, 255, 0.70) 0%, rgba(255, 255, 255, 0.52) 100%) !important;
            backdrop-filter: blur(22px) saturate(190%) !important;
            -webkit-backdrop-filter: blur(22px) saturate(190%) !important;
            border-bottom: 1px solid rgba(255, 255, 255, 0.65) !important;
            box-shadow: 0 6px 24px -4px rgba(11, 31, 58, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.75) !important;
          }
          .main-navbar.scrolled {
            background: linear-gradient(180deg, rgba(255, 255, 255, 0.78) 0%, rgba(255, 255, 255, 0.64) 100%) !important;
            backdrop-filter: blur(24px) saturate(200%) !important;
            -webkit-backdrop-filter: blur(24px) saturate(200%) !important;
            box-shadow: 0 10px 30px -8px rgba(11, 31, 58, 0.10), inset 0 1px 0 rgba(255, 255, 255, 0.85) !important;
          }
          @media (min-width: 992px) {
            .desktop-nav { display: flex !important; }
            .desktop-cta { display: flex !important; }
            .mobile-nav-toggle { display: none !important; }
          }
          .nav-link-item {
            position: relative;
            color: #0f172a !important;
            font-size: 1.08rem !important;
            font-weight: 600 !important;
            height: auto;
            display: inline-flex;
            align-items: center;
            padding: 8px 4px;
            gap: 7px;
            background: none;
            border: none;
            cursor: pointer;
            text-decoration: none;
            transition: color 180ms ease;
            text-shadow: none !important;
            white-space: nowrap;
          }
          .nav-link-item:hover,
          .nav-link-item:focus,
          .nav-link-item.menu-open {
            color: #0066cc !important;
          }
          .nav-link-item::after {
            content: '';
            position: absolute;
            bottom: -6px;
            left: 0;
            width: 100%;
            height: 3px;
            background-color: #0066cc;
            transform: scaleX(0);
            transform-origin: center;
            transition: transform 220ms cubic-bezier(0.16, 1, 0.3, 1);
            border-radius: 99px;
          }
          .nav-link-item:hover::after {
            transform: scaleX(1);
          }
          .nav-link-item.active {
            color: #0066cc !important;
            font-weight: 600 !important;
            border-bottom: none !important;
          }
          .nav-link-item.active::after {
            transform: scaleX(1) !important;
            background-color: #0066cc !important;
          }
          .btn-nav-glass {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #0284C7 0%, #0066CC 100%);
            color: #FFFFFF !important;
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 8px;
            font-family: var(--font-body);
            font-weight: 700;
            font-size: 0.98rem;
            padding: 13px 28px;
            box-shadow: 0 6px 18px rgba(0, 102, 204, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.22);
            transition: all 0.22s cubic-bezier(0.16, 1, 0.3, 1);
            text-decoration: none;
          }
          .btn-nav-glass:hover {
            background: linear-gradient(135deg, #0369A1 0%, #004DA3 100%);
            border-color: rgba(255, 255, 255, 0.3);
            color: #FFFFFF !important;
            transform: translateY(-2px);
            box-shadow: 0 10px 24px rgba(0, 102, 204, 0.36);
          }
          .nav-dropdown-menu {
            position: absolute;
            top: 100%;
            left: 0;
            min-width: 250px;
            width: max-content;
            background: rgba(255, 255, 255, 0.94);
            backdrop-filter: blur(24px) saturate(180%);
            -webkit-backdrop-filter: blur(24px) saturate(180%);
            border: 1px solid rgba(229, 231, 235, 0.9);
            border-radius: 12px;
            box-shadow: 0 16px 36px -6px rgba(11, 31, 58, 0.12), 0 0 0 1px rgba(11, 31, 58, 0.04);
            padding: 8px;
            z-index: 100;
            opacity: 0;
            visibility: hidden;
            transform: translateY(6px);
            pointer-events: none;
            transition: opacity 180ms ease,
                        transform 180ms cubic-bezier(0.16, 1, 0.3, 1),
                        visibility 180ms ease;
          }
          .nav-dropdown-menu.dropdown-open {
            opacity: 1;
            visibility: visible;
            transform: translateY(0);
            pointer-events: auto;
          }
          /* Invisible hover bridge: covers the gap completely so mouse never leaves hover zone */
          .nav-dropdown-menu::before {
            content: '';
            position: absolute;
            top: -16px;
            left: 0;
            right: 0;
            height: 16px;
            background: transparent;
          }
          .dropdown-sky-bar {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 3.5px;
            background: linear-gradient(90deg, #0066cc 0%, #0284c7 100%);
            border-top-left-radius: 12px;
            border-top-right-radius: 12px;
          }
          .dropdown-item {
            display: flex;
            align-items: center;
            justify-content: space-between;
            padding: 12px 16px;
            margin: 2px 0;
            border-radius: 8px;
            text-decoration: none;
            opacity: 1;
            background: transparent;
            transform: none !important;
            transition: background-color 160ms ease;
          }
          .dropdown-item:hover, .dropdown-item:focus {
            background-color: rgba(0, 102, 204, 0.08);
            outline: none;
            transform: none !important;
          }
          .dropdown-item-title {
            font-family: var(--font-heading);
            font-size: 1rem;
            font-weight: 600;
            color: #0f172a;
            white-space: nowrap;
            transition: color 160ms ease;
          }
          .dropdown-item:hover .dropdown-item-title {
            color: #0066cc;
          }
          .dropdown-arrow {
            color: #0066cc;
            opacity: 0;
            transform: none !important;
            transition: opacity 160ms ease;
            flex-shrink: 0;
            margin-left: 14px;
          }
          .dropdown-item:hover .dropdown-arrow,
          .active-dropdown-item .dropdown-arrow {
            opacity: 1;
          }
          .active-dropdown-item {
            background-color: rgba(0, 102, 204, 0.06);
            border-left: 3px solid #0066cc;
          }
          .active-dropdown-item .dropdown-item-title {
            color: #0066cc;
          }
          @keyframes drawerSlide {
            from { opacity: 0; transform: translateX(-10px); }
            to { opacity: 1; transform: translateX(0); }
          }
          @supports not (backdrop-filter: blur(14px)) {
            .main-navbar {
              background: #FFFFFF !important;
            }
            .nav-dropdown-menu {
              background: #FFFFFF !important;
            }
          }
        `}</style>
      </header>
    </>
  );
}
