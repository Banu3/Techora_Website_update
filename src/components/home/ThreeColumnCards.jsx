import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Image as ImageIcon } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

/**
 * =======================================================================
 * SERVICE CARD IMAGES - SOURCES & LICENSING (ROYALTY-FREE COMMERCIAL USE)
 * =======================================================================
 *
 * 1. Executive Talent Acquisition
 *    - Destination File: /public/images/services/executive-talent.webp
 *    - Source: Unsplash (Commercial Use License)
 *    - Source URL: https://images.unsplash.com/photo-1521791136064-7986c2920216
 *    - Photographer: Cytonn Photography (@cytonn_photography)
 *    - Description: Authentic senior-level executive interview agreement and handshake
 *                   across a modern corporate meeting desk with professional business attire.
 *                   Candid natural lighting, no stiff poses, subtle cool navy grading.
 *    - Aspect Ratio: 16:10 | Dimensions: 1200x750 | WebP: ~47.6 KB (< 150 KB)
 *
 * 2. Payroll Solutions and Statutory Governance
 *    - Destination File: /public/images/services/payroll-governance.webp
 *    - Source: Unsplash (Commercial Use License)
 *    - Source URL: https://images.unsplash.com/photo-1454165804606-c3d57bc86b40
 *    - Photographer: Scott Graham (@homajob)
 *    - Description: Close-up of corporate finance specialist hands reviewing payroll
 *                   spreadsheets, calculations, calculator, and statutory compliance
 *                   documentation on a clean desk.
 *    - Aspect Ratio: 16:10 | Dimensions: 1200x750 | WebP: ~50.3 KB (< 150 KB)
 *
 * 3. Strategic Workforce Advisory
 *    - Destination File: /public/images/services/workforce-advisory.webp
 *    - Source: Unsplash (Commercial Use License)
 *    - Source URL: https://images.unsplash.com/photo-1542744173-8e7e53415bb0
 *    - Photographer: Campaign Creators (@campaign_creators)
 *    - Description: Modern corporate boardroom strategy meeting with a diverse executive
 *                   team actively analyzing charts, workforce data, and organizational growth metrics.
 *    - Aspect Ratio: 16:10 | Dimensions: 1200x750 | WebP: ~82.1 KB (< 150 KB)
 * =======================================================================
 */

const SERVICES_DATA = [
  {
    id: 'recruitment',
    title: 'Recruitment Solutions',
    subtitle: 'Connecting Talent with Opportunity',
    description:
      'We specialize in identifying, attracting, and recruiting skilled professionals who align with your business goals. Our strategic approach helps organizations build high-performing teams and discover talent with the potential to lead and grow.',
    link: '/services/recruitment',
    image: '/images/services/executive-talent.webp',
    alt: 'Executive search interview and candidate assessment handshake across corporate desk',
  },
  {
    id: 'payroll',
    title: 'Payroll Management',
    subtitle: 'Accuracy. Efficiency. Confidentiality.',
    description:
      'We provide reliable payroll management support designed to streamline salary processing, maintain accurate payroll records, and handle employee compensation information confidentially. Our services help businesses manage payroll operations efficiently and focus on their core objectives.',
    link: '/services/payroll',
    image: '/images/services/payroll-governance.webp',
    alt: 'Corporate payroll administration, financial spreadsheet review, and statutory compliance documentation',
  },
];

export default function ThreeColumnCards() {
  const [imgErrors, setImgErrors] = useState({});
  const [customImages, setCustomImages] = useState({});

  useEffect(() => {
    // Check for admin-customized images in localStorage (syncs with Admin Dashboard)
    const stored = {};
    SERVICES_DATA.forEach((service) => {
      const customImg = localStorage.getItem(`techora_service_card_image_${service.id}`);
      if (customImg) {
        stored[service.id] = customImg;
      }
    });
    setCustomImages(stored);
  }, []);

  const handleImageError = (id) => {
    setImgErrors((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section
      style={{
        backgroundColor: 'var(--mist)',
        padding: '96px 0',
        borderBottom: '1px solid var(--line)',
      }}
      className="two-column-services-section"
    >
      <div className="container">
        <ScrollReveal>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '36px',
            }}
            className="services-cards-grid"
          >
            {SERVICES_DATA.map((service) => {
              const imageSrc = customImages[service.id] || service.image;
              const hasError = !!imgErrors[service.id];

              return (
                <div key={service.id} className="stagger-card" style={{ height: '100%' }}>
                  <article className="service-card-two-col">
                    {/* Landscape Image on Top (16:10 aspect ratio, rounded corners via parent card) */}
                    <div className="service-card-img-wrap">
                      {hasError ? (
                        /* Fallback navy-gradient placeholder if image fails to load */
                        <div
                          className="service-card-img-fallback"
                          role="img"
                          aria-label={`${service.title} placeholder`}
                        >
                          <div
                            style={{
                              width: '44px',
                              height: '44px',
                              borderRadius: '50%',
                              backgroundColor: 'rgba(255, 255, 255, 0.08)',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              marginBottom: '10px',
                              border: '1px solid rgba(255, 255, 255, 0.15)',
                            }}
                          >
                            <ImageIcon size={20} style={{ color: 'var(--sky-400, #38BDF8)' }} />
                          </div>
                          <span
                            style={{
                              fontFamily: 'var(--font-heading)',
                              fontSize: '0.875rem',
                              fontWeight: 600,
                              letterSpacing: '0.02em',
                              color: '#FFFFFF',
                            }}
                          >
                            TECHORA Practice
                          </span>
                          <span
                            style={{
                              fontSize: '0.75rem',
                              color: 'rgba(255, 255, 255, 0.65)',
                              marginTop: '4px',
                            }}
                          >
                            {service.title}
                          </span>
                        </div>
                      ) : (
                        <>
                          <img
                            src={imageSrc}
                            alt={service.alt}
                            width="1200"
                            height="750"
                            loading="lazy"
                            onError={() => handleImageError(service.id)}
                            className="service-card-img"
                          />
                          {/* Subtle navy gradient overlay (10-15%) to blend with theme */}
                          <div className="service-card-img-overlay" aria-hidden="true" />
                        </>
                      )}
                    </div>

                    {/* Card Content Body */}
                    <div className="service-card-body">
                      {/* Bold Title */}
                      <h3
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: 'clamp(1.35rem, 2vw, 1.55rem)',
                          fontWeight: 700,
                          color: 'var(--navy-900)',
                          marginBottom: '6px',
                          lineHeight: 1.3,
                          letterSpacing: '-0.015em',
                        }}
                      >
                        {service.title}
                      </h3>

                      {/* Subtitle / Tagline */}
                      <p
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '0.98rem',
                          fontWeight: 600,
                          color: 'var(--sky-600)',
                          marginBottom: '16px',
                          lineHeight: 1.4,
                        }}
                      >
                        {service.subtitle}
                      </p>

                      {/* Full Description */}
                      <p
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: '1rem',
                          lineHeight: 1.7,
                          color: 'var(--ink)',
                          marginBottom: '26px',
                          textWrap: 'pretty',
                        }}
                      >
                        {service.description}
                      </p>

                      {/* Full-width Black Button matching reference */}
                      <div style={{ marginTop: 'auto', width: '100%', paddingTop: '10px' }}>
                        <Link
                          to={service.link}
                          className="service-card-btn-black"
                          aria-label={`Read more about ${service.title}`}
                        >
                          Read more
                        </Link>
                      </div>
                    </div>
                  </article>
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>

      <style>{`
        .service-card-two-col {
          background-color: var(--white);
          border: 1px solid #E2E8F0;
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          height: 100%;
          box-shadow: 0 10px 30px -8px rgba(7, 20, 38, 0.07);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-color 0.35s ease;
        }

        .service-card-two-col:hover {
          transform: translateY(-6px);
          box-shadow: 0 24px 48px -12px rgba(7, 20, 38, 0.14);
          border-color: rgba(2, 132, 199, 0.4);
        }

        .service-card-two-col .service-card-img-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          overflow: hidden;
          background-color: var(--navy-900);
        }

        .service-card-two-col .service-card-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.45s cubic-bezier(0.16, 1, 0.3, 1);
          display: block;
        }

        .service-card-two-col:hover .service-card-img {
          transform: scale(1.04);
        }

        .service-card-two-col .service-card-body {
          padding: 34px 32px 34px;
          display: flex;
          flex-direction: column;
          flex: 1;
        }

        .service-card-btn-black {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          background: linear-gradient(135deg, #0B1F3A 0%, #12305A 100%);
          color: #FFFFFF !important;
          font-family: var(--font-body);
          font-size: 0.98rem;
          font-weight: 700;
          padding: 14px 24px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          cursor: pointer;
          text-decoration: none;
          transition: all 0.24s cubic-bezier(0.16, 1, 0.3, 1);
          margin-top: auto;
          box-shadow: 0 6px 16px -4px rgba(11, 31, 58, 0.22);
        }

        .service-card-btn-black:hover {
          background: linear-gradient(135deg, #0284C7 0%, #0F7FC4 100%);
          border-color: rgba(56, 189, 248, 0.4);
          color: #FFFFFF !important;
          transform: translateY(-2px);
          box-shadow: 0 12px 24px -6px rgba(2, 132, 199, 0.38);
        }

        @media (max-width: 900px) {
          .services-cards-grid {
            grid-template-columns: 1fr !important;
            gap: 28px !important;
          }
          .service-card-two-col .service-card-body {
            padding: 26px 22px 28px;
          }
        }
      `}</style>
    </section>
  );
}
