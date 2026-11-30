import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Lock } from 'lucide-react';
import Breadcrumbs from '../components/Breadcrumbs';
import PageHeader from '../components/PageHeader';
import PortraitCard from '../components/profile/PortraitCard';
import CTASection from '../components/CTASection';
import { leadershipContent } from '../content/leadershipContent';
import { features } from '../config/features';

export default function Leadership({ onOpenConsultModal }) {
  const isLocked = !features.leadershipEnabled;

  useEffect(() => {
    document.title = isLocked ? 'Leadership Team | Locked | TECHORA Consultant' : leadershipContent.seo.title;

    // Inject BreadcrumbList JSON-LD
    const jsonLdId = 'leadership-breadcrumbs-schema';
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
          { '@type': 'ListItem', position: 2, name: 'Profile', item: 'https://techora.consulting/profile/leadership' },
          { '@type': 'ListItem', position: 3, name: 'Leadership Team', item: 'https://techora.consulting/profile/leadership' },
        ],
      });
      document.head.appendChild(script);
    }
  }, [isLocked]);

  if (isLocked) {
    return (
      <div className="page-leadership-locked" style={{ backgroundColor: 'var(--white)' }}>
        <header
          className="hero-full-bleed"
          style={{
            position: 'relative',
            width: '100%',
            minHeight: 'clamp(460px, 60vh, 620px)',
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden',
            backgroundColor: 'var(--navy-950)',
          }}
          aria-label="Leadership Header"
        >
          <img
            src="/images/profile/leadership-real.jpg"
            alt="TECHORA Leadership"
            width="1920"
            height="1080"
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 30%',
              zIndex: 0,
              filter: 'contrast(1.02) brightness(0.6)',
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(7, 20, 38, 0.95) 0%, rgba(7, 20, 38, 0.75) 55%, rgba(7, 20, 38, 0.4) 100%)',
              zIndex: 1,
            }}
          />
          <div className="container" style={{ position: 'relative', zIndex: 2, padding: '80px 32px' }}>
            <div style={{ maxWidth: '680px' }}>
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '4px 12px',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  border: '1px solid rgba(255, 255, 255, 0.2)',
                  borderRadius: '4px',
                  marginBottom: '18px',
                }}
              >
                <Lock size={13} color="var(--sky-500)" />
                <span
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: 'var(--sky-500)',
                  }}
                >
                  Our Leadership • Locked
                </span>
              </div>
              <h1
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'var(--fs-page-title)',
                  fontWeight: 700,
                  color: 'var(--white)',
                  lineHeight: 1.15,
                  letterSpacing: '-0.01em',
                  marginBottom: '18px',
                }}
              >
                Executive Leadership Team
              </h1>
              <p
                style={{
                  fontSize: '1.0625rem',
                  lineHeight: 1.68,
                  color: 'rgba(255, 255, 255, 0.90)',
                  marginBottom: '32px',
                  maxWidth: '62ch',
                }}
              >
                This section is currently locked and being prepared. Contact TECHORA to connect with our practice leaders and executive partners.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: '18px', flexWrap: 'wrap' }}>
                <Link
                  to="/profile/about-us"
                  className="btn-navy"
                  style={{
                    backgroundColor: 'var(--sky-500)',
                    borderColor: 'var(--sky-500)',
                    color: 'var(--navy-950)',
                    fontWeight: 700,
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '12px 24px',
                    borderRadius: '6px',
                  }}
                >
                  Explore About Us <ArrowRight size={16} />
                </Link>
                <Link
                  to="/partner-with-us"
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: '0.9375rem',
                    fontWeight: 600,
                    color: 'var(--white)',
                    textDecoration: 'none',
                    borderBottom: '1px solid var(--sky-500)',
                    paddingBottom: '2px',
                  }}
                >
                  Partner With Us
                </Link>
              </div>
            </div>
          </div>
        </header>
      </div>
    );
  }

  const featuredLeader = leadershipContent.leaders.find((l) => l.isFeatured) || leadershipContent.leaders[0];
  const otherLeaders = leadershipContent.leaders.filter((l) => l.id !== featuredLeader.id);

  return (
    <div style={{ backgroundColor: 'var(--white)' }}>
      {/* =========================================================================
          HERO: Full-bleed canonical photography with left overlay
          ========================================================================= */}
      <PageHeader
        breadcrumbs={[{ label: 'Profile', to: '/profile/about-us' }, { label: 'Our Leadership Team' }]}
        eyebrow={leadershipContent.hero.eyebrow}
        title={leadershipContent.hero.heading}
        subtitle={leadershipContent.hero.introLine}
        imageSrc="/images/profile/leadership-real.jpg"
        imageAlt="TECHORA Senior Leadership Advisory Board"
        objectPosition="center 30%"
      />

      {/* =========================================================================
          LEADERSHIP SHOWCASE
          1. Large featured composition (portrait 4:5 left, text right)
          2. Remaining leaders using refined alternating row layout / 2-column portrait grid
          ========================================================================= */}
      <section style={{ backgroundColor: 'var(--white)', padding: '80px 0 96px 0', borderBottom: '1px solid var(--line)' }}>
        <div className="container">
          {/* Featured Leader Card */}
          {featuredLeader && (
            <PortraitCard leader={featuredLeader} isFeatured={true} />
          )}

          {/* Practice Principals Header */}
          <div style={{ marginBottom: '36px' }}>
            <div className="eyebrow-label" style={{ marginBottom: '8px' }}>
              Practice Leadership
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  color: 'var(--navy-900)',
                  margin: 0,
                }}
              >
                Practice Directors &amp; Senior Consultants
              </h2>
              <div className="thin-sky-rule" />
            </div>
          </div>

          {/* Remaining Leaders in 2-Column Portrait Grid */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))',
              gap: '32px',
            }}
            className="other-leaders-grid"
          >
            {otherLeaders.map((leader) => (
              <PortraitCard key={leader.id} leader={leader} isFeatured={false} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          FINAL CTA BAND: "Work With Our Team" linking to /partner-with-us
          ========================================================================= */}
      <CTASection
        eyebrow={leadershipContent.cta.eyebrow}
        title={leadershipContent.cta.heading}
        description={leadershipContent.cta.subheading}
        primaryActionText={leadershipContent.cta.buttonText}
        onPrimaryAction={onOpenConsultModal}
        secondaryActionText="Explore Our Legacy"
        secondaryActionTo="/profile/our-legacy"
      />

      <style>{`
        @media (max-width: 600px) {
          .other-leaders-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
