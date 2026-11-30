import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import ServiceHero from '../components/services/ServiceHero';
import SectionLabel from '../components/profile/SectionLabel';
import ExpertiseCarousel from '../components/industries/ExpertiseCarousel';
import IndustryEnquiryForm from '../components/industries/IndustryEnquiryForm';
import { industriesContent, expertiseSlides } from '../content/industriesContent';

export default function Industries({ onOpenConsultModal }) {
  const [selectedIndustry, setSelectedIndustry] = useState('');

  const {
    seo,
    hero,
    intro,
    industries = [],
    enquirySection,
  } = industriesContent;

  useEffect(() => {
    document.title = seo.title;

    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = seo.description;

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = seo.canonical;
  }, [seo]);

  const breadcrumbs = [
    { label: 'Home', to: '/' },
    { label: 'Expertise', to: '/expertise/industries' },
    { label: 'Industries' },
  ];

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://techora.consulting/' },
      { '@type': 'ListItem', position: 2, name: 'Expertise', item: 'https://techora.consulting/expertise/industries' },
      { '@type': 'ListItem', position: 3, name: 'Industries', item: seo.canonical },
    ],
  };

  const handleEnquireFromSection = (industryName) => {
    setSelectedIndustry(industryName);
    const el = document.getElementById('industry-enquiry');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="page-industries" style={{ backgroundColor: 'var(--white)' }}>
      {/* Breadcrumb JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero Section */}
      <ServiceHero
        variant="editorial"
        breadcrumbs={breadcrumbs}
        eyebrow={hero.eyebrow}
        title={hero.h1}
        subtitle={hero.supportingText}
        primaryCtaText={hero.primaryCtaText}
        primaryCtaLink={hero.primaryCtaLink}
        imageSrc="/images/industries-office.webp"
        imageAlt={hero.imageAlt}
      />

      {/* Intro Section */}
      <section
        style={{
          padding: '88px 0',
          backgroundColor: 'var(--white)',
          borderBottom: '1px solid var(--line)',
        }}
        aria-label="Sector Engagement Model"
      >
        <div className="container">
          {intro.sectionNumber && (
            <SectionLabel num={intro.sectionNumber} text={intro.label} />
          )}
          <div
            style={
              intro.sideNote && intro.sideNote.content
                ? {
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
                    gap: '48px',
                    alignItems: 'start',
                    marginTop: intro.sectionNumber ? '16px' : '0',
                  }
                : {
                    maxWidth: '840px',
                    margin: intro.sectionNumber ? '16px auto 0 auto' : '0 auto',
                    textAlign: 'center',
                  }
            }
          >
            <div style={{ maxWidth: '840px', margin: intro.sideNote && intro.sideNote.content ? '0' : '0 auto' }}>
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.8rem, 2.8vw, 2.4rem)',
                  fontWeight: 800,
                  color: 'var(--navy-900)',
                  lineHeight: 1.25,
                  letterSpacing: '-0.02em',
                  marginBottom: '20px',
                }}
              >
                {intro.statement}
              </h2>
              <p
                style={{
                  fontSize: 'clamp(1.05rem, 1.35vw, 1.15rem)',
                  lineHeight: 1.7,
                  color: 'var(--ink-600)',
                  margin: 0,
                }}
              >
                {intro.body}
              </p>
            </div>

            {intro.sideNote && intro.sideNote.content && (
              <div
                style={{
                  backgroundColor: 'var(--mist-50)',
                  borderLeft: '3px solid var(--sky-500)',
                  padding: '28px 24px',
                  borderTop: '1px solid var(--line)',
                  borderRight: '1px solid var(--line)',
                  borderBottom: '1px solid var(--line)',
                }}
              >
                <div
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: 'var(--navy-900)',
                    marginBottom: '8px',
                  }}
                >
                  {intro.sideNote.title}
                </div>
                <p
                  style={{
                    fontSize: '0.9rem',
                    lineHeight: 1.65,
                    color: 'var(--ink-600)',
                    margin: 0,
                  }}
                >
                  {intro.sideNote.content}
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 02 Sector Specializations Carousel (Matching Image 1 Design) */}
      <ExpertiseCarousel
        slides={expertiseSlides || industriesContent.expertiseSlides}
        onSelectIndustry={handleEnquireFromSection}
      />

      {/* 03 Enquiry Section — Navy band with short form */}
      <IndustryEnquiryForm
        selectedIndustry={selectedIndustry}
        industriesList={industries}
      />
    </div>
  );
}
