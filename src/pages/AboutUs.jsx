import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, CheckCircle2, ShieldCheck, FileCheck2, Users, Building2, Briefcase, Target, Compass } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import PageHeader from '../components/PageHeader';
import ValueList from '../components/profile/ValueList';
import PhotoBand from '../components/profile/PhotoBand';
import CTASection from '../components/CTASection';
import { aboutContent } from '../content/aboutContent';
import { useSiteContent } from '../context/SiteContentContext';

export default function AboutUs({ onOpenConsultModal }) {
  const { t } = useSiteContent();
  useEffect(() => {
    document.title = aboutContent.seo.title;
    
    // Inject BreadcrumbList JSON-LD
    const jsonLdId = 'about-breadcrumbs-schema';
    let script = document.getElementById(jsonLdId);
    if (!script) {
      script = document.createElement('script');
      script.id = jsonLdId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://techora.consulting/' },
          { '@type': 'ListItem', position: 2, name: 'Profile', item: 'https://techora.consulting/profile/about-us' },
          { '@type': 'ListItem', position: 3, name: 'About Us', item: 'https://techora.consulting/profile/about-us' },
        ],
      });
      document.head.appendChild(script);
    }
  }, []);

  return (
    <div style={{ backgroundColor: 'var(--white)', width: '100%', maxWidth: '100%', overflowX: 'hidden' }}>
      {/* =========================================================================
          HERO BANNER: Centered 'About Us' with 'Home > About Us' breadcrumb
          ========================================================================= */}
      <PageHeader
        breadcrumbs={[{ label: 'About Us' }]}
        title="About Us"
        imageSrc="/images/about-mountain-clean.jpg"
        imageAlt="TECHORA Consultant - Corporate Leadership Summit"
        objectPosition="center 40%"
        centered={true}
        minHeight="clamp(420px, 50vw, 640px)"
        overlayGradient="linear-gradient(180deg, rgba(7, 20, 38, 0.38) 0%, rgba(7, 20, 38, 0.14) 45%, rgba(7, 20, 38, 0.40) 100%)"
        titleShadow={true}
      />

      {/* =========================================================================
          01 ABOUT TECHORA (Lloyds-Style Centered Editorial Layout)
          ========================================================================= */}
      <section style={{ backgroundColor: 'var(--white)', padding: '100px 0 96px', borderBottom: '1px solid var(--line)' }}>
        <div className="container" style={{ textAlign: 'center' }}>

          {/* Centered Main Headline matching Image 1 */}
          <div style={{ maxWidth: '960px', margin: '0 auto 30px', textAlign: 'center' }}>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.2rem, 3.8vw, 3.1rem)',
                lineHeight: 1.22,
                letterSpacing: '-0.02em',
                color: 'var(--navy-900)',
                fontWeight: 700,
                margin: 0,
              }}
            >
              About Techora
            </h2>
          </div>

          {/* Centered Editorial Paragraph matching Image 1 */}
          <div
            style={{
              maxWidth: '1020px',
              margin: '0 auto',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1.08rem, 1.25vw, 1.2rem)',
                lineHeight: 1.85,
                color: '#1e293b',
                fontWeight: 400,
                margin: '0 auto',
                maxWidth: '980px',
                textAlign: 'center',
              }}
            >
              TECHORA Consultants is a recruitment and payroll solutions company established in 2026 by recruitment professionals with extensive experience in corporate hiring and workforce management. At Techora, we believe recruitment is more than filling a position — it is about identifying the right individuals who bring expertise, demonstrate leadership qualities, take ownership, and contribute to an organization&apos;s growth. Alongside our recruitment services, we provide reliable payroll solutions that help businesses manage employee compensation efficiently, connecting organizations with the right talent, building stronger teams, and supporting sustainable business growth.
            </p>

            {/* Lloyds-Style Rounded Outline Action Button */}
            <div style={{ marginTop: '38px', display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <Link
                to="/careers"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '13px 34px',
                  borderRadius: '8px',
                  border: '2px solid var(--sky-600)',
                  backgroundColor: 'transparent',
                  color: 'var(--sky-600)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.05rem',
                  fontWeight: 600,
                  textDecoration: 'none',
                  letterSpacing: '0.01em',
                  transition: 'all 0.22s cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--sky-600)';
                  e.currentTarget.style.color = '#FFFFFF';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                  e.currentTarget.style.boxShadow = '0 8px 20px rgba(15, 127, 196, 0.22)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = 'var(--sky-600)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                Search and apply for jobs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          02 OUR MISSION & OUR VISION
          ========================================================================= */}
      <section style={{ backgroundColor: 'var(--mist-50)', padding: '88px 0', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto 48px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 3.2vw, 2.7rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                color: 'var(--navy-900)',
                fontWeight: 800,
                margin: 0,
              }}
            >
              Our Mission &amp; Our Vision
            </h2>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: '36px',
              alignItems: 'stretch',
            }}
            className="mission-vision-grid"
          >
            {/* Our Mission Card — Matching Image 2 Lloyds Style */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '8px',
                padding: '48px 40px',
                border: '1px solid var(--line)',
                boxShadow: '0 4px 20px rgba(7, 20, 38, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              className="mission-card"
            >
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.55rem, 2.2vw, 1.8rem)',
                  fontWeight: 700,
                  color: 'var(--navy-900)',
                  marginBottom: '20px',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.25,
                }}
              >
                Our Mission
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(1.05rem, 1.2vw, 1.125rem)',
                  lineHeight: 1.8,
                  color: '#2c3e50',
                  fontWeight: 400,
                  margin: 0,
                  textAlign: 'left',
                  textWrap: 'pretty',
                }}
              >
                To connect businesses with the right talent by identifying individuals who bring expertise, leadership potential, and a commitment to growth. Through strategic recruitment and reliable payroll solutions, we empower organizations to build stronger teams, streamline workforce operations, and achieve sustainable success.
              </p>
            </div>

            {/* Our Vision Card — Matching Image 2 Lloyds Style */}
            <div
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '8px',
                padding: '48px 40px',
                border: '1px solid var(--line)',
                boxShadow: '0 4px 20px rgba(7, 20, 38, 0.04)',
                display: 'flex',
                flexDirection: 'column',
                transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              }}
              className="vision-card"
            >
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.55rem, 2.2vw, 1.8rem)',
                  fontWeight: 700,
                  color: 'var(--navy-900)',
                  marginBottom: '20px',
                  letterSpacing: '-0.02em',
                  lineHeight: 1.25,
                }}
              >
                Our Vision
              </h3>

              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(1.05rem, 1.2vw, 1.125rem)',
                  lineHeight: 1.8,
                  color: '#2c3e50',
                  fontWeight: 400,
                  margin: 0,
                  textAlign: 'left',
                  textWrap: 'pretty',
                }}
              >
                To become a trusted recruitment and payroll partner, recognized for connecting businesses with quality professionals who demonstrate leadership potential, drive organizational growth, and shape the future of business. We aspire to help organizations build exceptional teams and achieve lasting success through the power of the right talent.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          03 OUR VALUES (Matching Lloyds Reference Image 1 & 3)
          ========================================================================= */}
      <section
        style={{
          backgroundColor: '#FFFFFF',
          padding: '100px 0 96px',
          borderBottom: '1px solid var(--line)',
        }}
        className="our-values-section"
      >
        <div className="container">
          {/* Section Headline matching Image 1 & 3 */}
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2.2rem, 3.8vw, 3rem)',
                lineHeight: 1.2,
                letterSpacing: '-0.02em',
                color: 'var(--navy-900)',
                fontWeight: 700,
                margin: 0,
              }}
            >
              Our values
            </h2>
          </div>

          {/* 5-Column Values Grid matching Image 1 & 3 */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '40px 24px',
              alignItems: 'start',
              textAlign: 'center',
            }}
            className="our-values-grid"
          >
            {/* 1. People-First */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '84px', height: '84px', marginBottom: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src="/images/values/heart.png"
                  alt="People-First value icon"
                  width="84"
                  height="84"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  loading="lazy"
                />
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  color: '#006a4e',
                  marginBottom: '12px',
                  letterSpacing: '-0.01em',
                }}
              >
                People-First
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.02rem',
                  lineHeight: 1.55,
                  color: '#334155',
                  margin: 0,
                  maxWidth: '240px',
                  textAlign: 'center',
                }}
              >
                We put <strong style={{ color: '#0F172A', fontWeight: 700 }}>people first</strong> and connect businesses with quality talent.
              </p>
            </div>

            {/* 2. Bold */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '84px', height: '84px', marginBottom: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src="/images/values/bold.jpg"
                  alt="Bold value icon"
                  width="84"
                  height="84"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.06))' }}
                  loading="lazy"
                />
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  color: '#006a4e',
                  marginBottom: '12px',
                  letterSpacing: '-0.01em',
                }}
              >
                Bold
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.02rem',
                  lineHeight: 1.55,
                  color: '#334155',
                  margin: 0,
                  maxWidth: '240px',
                  textAlign: 'center',
                }}
              >
                We recognize <strong style={{ color: '#0F172A', fontWeight: 700 }}>leadership potential</strong> and drive business growth.
              </p>
            </div>

            {/* 3. Inclusive */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '84px', height: '84px', marginBottom: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src="/images/values/inclusive.jpg"
                  alt="Inclusive value icon"
                  width="84"
                  height="84"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.06))' }}
                  loading="lazy"
                />
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  color: '#006a4e',
                  marginBottom: '12px',
                  letterSpacing: '-0.01em',
                }}
              >
                Inclusive
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.02rem',
                  lineHeight: 1.55,
                  color: '#334155',
                  margin: 0,
                  maxWidth: '240px',
                  textAlign: 'center',
                }}
              >
                We value <strong style={{ color: '#0F172A', fontWeight: 700 }}>diverse perspectives</strong> and equal opportunities.
              </p>
            </div>

            {/* 4. Excellence */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '84px', height: '84px', marginBottom: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src="/images/values/excellence.png"
                  alt="Excellence value icon"
                  width="84"
                  height="84"
                  style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  loading="lazy"
                />
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  color: '#006a4e',
                  marginBottom: '12px',
                  letterSpacing: '-0.01em',
                }}
              >
                Excellence
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.02rem',
                  lineHeight: 1.55,
                  color: '#334155',
                  margin: 0,
                  maxWidth: '240px',
                  textAlign: 'center',
                }}
              >
                We deliver <strong style={{ color: '#0F172A', fontWeight: 700 }}>quality recruitment</strong> and reliable payroll solutions.
              </p>
            </div>

            {/* 5. Trust */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '84px', height: '84px', marginBottom: '22px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <img
                  src="/images/values/trust.jpg"
                  alt="Trust value icon"
                  width="84"
                  height="84"
                  style={{ width: '100%', height: '100%', objectFit: 'contain', filter: 'drop-shadow(0 6px 16px rgba(0,0,0,0.06))' }}
                  loading="lazy"
                />
              </div>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.45rem',
                  fontWeight: 700,
                  color: '#006a4e',
                  marginBottom: '12px',
                  letterSpacing: '-0.01em',
                }}
              >
                Trust
              </h3>
              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '1.02rem',
                  lineHeight: 1.55,
                  color: '#334155',
                  margin: 0,
                  maxWidth: '240px',
                  textAlign: 'center',
                }}
              >
                We build <strong style={{ color: '#0F172A', fontWeight: 700 }}>trust</strong> through honesty, transparency, and reliable service.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          04 CORE INSTITUTIONAL VALUES
          ========================================================================= */}
      <section style={{ backgroundColor: 'var(--white)', padding: '96px 0', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          <div style={{ maxWidth: '820px', marginBottom: '56px' }}>
            <h2
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(2rem, 3.2vw, 2.7rem)',
                lineHeight: 1.2,
                color: 'var(--navy-900)',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                marginBottom: '16px',
              }}
            >
              {aboutContent.values.headline}
            </h2>
            <div className="thin-sky-rule" />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '24px',
            }}
            className="about-values-grid"
          >
            {aboutContent.values.items.map((item, idx) => {
              const icons = [ShieldCheck, FileCheck2, Users, CheckCircle2];
              const IconComp = icons[idx % icons.length];
              return (
                <div
                  key={item.num || idx}
                  style={{
                    backgroundColor: 'var(--mist-50)',
                    border: '1px solid var(--line)',
                    borderRadius: '4px',
                    padding: '36px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    transition: 'transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease',
                  }}
                  className="tenet-card"
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
                    <div
                      style={{
                        width: '42px',
                        height: '42px',
                        borderRadius: '4px',
                        backgroundColor: 'rgba(14, 165, 233, 0.1)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <IconComp size={20} color="var(--sky-600)" />
                    </div>
                    <span
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.25rem',
                        fontWeight: 800,
                        color: 'var(--sky-500)',
                        letterSpacing: '0.04em',
                      }}
                    >
                      {item.num}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.2rem',
                      fontWeight: 800,
                      color: 'var(--navy-900)',
                      marginBottom: '12px',
                      lineHeight: 1.3,
                    }}
                  >
                    {item.name}
                  </h3>

                  <p
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: '0.95rem',
                      lineHeight: 1.68,
                      color: 'var(--ink)',
                      margin: 0,
                    }}
                  >
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 06 Methodology Approach Photo Band */}
      {aboutContent.approach && (
        <PhotoBand
          num={aboutContent.approach.sectionNum}
          label={aboutContent.approach.label}
          headline={aboutContent.approach.headline}
          subheading={aboutContent.approach.subheading}
          image={aboutContent.approach.image}
          steps={aboutContent.approach.steps}
        />
      )}

      {/* CTA Section */}
      <CTASection
        title="Ready to Strengthen Your Leadership or Workforce Operations?"
        subtitle="Consult directly with TECHORA's practice directors for confidential executive talent mapping or statutory payroll governance."
        primaryAction={{
          label: 'Request Consultation',
          onClick: onOpenConsultModal,
        }}
        secondaryAction={{
          label: 'Explore Our Services',
          href: '/services/recruitment',
        }}
      />

      <style>{`
        .btn-request-consult-orange:hover {
          background-color: #ea580c !important;
          color: #FFFFFF !important;
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(234, 88, 12, 0.35);
        }

        .mission-card:hover,
        .vision-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 36px rgba(7, 20, 38, 0.1) !important;
        }

        .tenet-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 28px rgba(7, 20, 38, 0.08) !important;
          border-color: var(--sky-500) !important;
        }

        .about-alongside-card:hover .alongside-img {
          transform: scale(1.04);
        }

        .about-alongside-card:hover .alongside-overlay {
          background-color: rgba(7, 20, 38, 0.28) !important;
        }

        .about-alongside-card:hover .alongside-play-btn {
          transform: scale(1.12);
          background-color: var(--sky-600) !important;
          border-color: #FFFFFF !important;
          box-shadow: 0 12px 32px rgba(15, 127, 196, 0.5) !important;
        }

        @media (max-width: 860px) {
          .about-two-col-grid,
          .mission-vision-grid,
          .about-alongside-grid,
          .about-group-grid,
          .about-values-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
        }
      `}</style>
    </div>
  );
}
