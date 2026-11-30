import React, { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';

export default function ExpertiseCarousel({ slides = [], onSelectIndustry }) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  // Update scroll capabilities and active index based on scroll position
  const updateScrollState = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setCanScrollLeft(scrollLeft > 10);
    setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);

    // Approximate active card index
    const cardWidth = clientWidth / (window.innerWidth <= 640 ? 1 : window.innerWidth <= 1024 ? 2 : 3);
    const index = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.max(0, Math.min(slides.length - 1, index)));
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', updateScrollState, { passive: true });
      window.addEventListener('resize', updateScrollState);
      updateScrollState();
    }
    return () => {
      if (el) el.removeEventListener('scroll', updateScrollState);
      window.removeEventListener('resize', updateScrollState);
    };
  }, [slides]);

  const scrollByCard = (direction) => {
    if (!scrollRef.current) return;
    const clientWidth = scrollRef.current.clientWidth;
    const cardsVisible = window.innerWidth <= 640 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
    const cardWidth = clientWidth / cardsVisible;
    const scrollAmount = direction === 'left' ? -cardWidth : cardWidth;
    scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const scrollToIndex = (idx) => {
    if (!scrollRef.current) return;
    const clientWidth = scrollRef.current.clientWidth;
    const cardsVisible = window.innerWidth <= 640 ? 1 : window.innerWidth <= 1024 ? 2 : 3;
    const cardWidth = clientWidth / cardsVisible;
    scrollRef.current.scrollTo({ left: idx * cardWidth, behavior: 'smooth' });
  };

  return (
    <section
      style={{
        padding: '72px 0 96px 0',
        backgroundColor: '#F8FBFE',
        borderBottom: '1px solid var(--line)',
        position: 'relative',
        overflow: 'hidden',
      }}
      aria-label="Expertise Sliding Content"
    >
      <div className="container" style={{ position: 'relative' }}>
        {/* Section Header */}
        <div style={{ maxWidth: '800px', margin: '0 auto 44px auto', textAlign: 'center' }}>
          <div
            style={{
              fontSize: '0.8125rem',
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.12em',
              color: 'var(--sky-600)',
              marginBottom: '10px',
            }}
          >
            Sector Specializations
          </div>
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(1.9rem, 3.2vw, 2.65rem)',
              fontWeight: 700,
              color: 'var(--navy-900)',
              lineHeight: 1.2,
              letterSpacing: '-0.02em',
              margin: '0 0 12px 0',
            }}
          >
            Our Industry Expertise
          </h2>
          <p
            style={{
              fontSize: '1.05rem',
              color: 'var(--ink)',
              lineHeight: 1.65,
              margin: 0,
            }}
          >
            Explore our domain-specific talent acquisition and workforce recruitment capabilities across 13 major global industries.
          </p>
        </div>

        {/* Carousel Container with Floating Navigation Arrows */}
        <div style={{ position: 'relative' }}>
          {/* Left Arrow Button */}
          <button
            type="button"
            onClick={() => scrollByCard('left')}
            disabled={!canScrollLeft}
            aria-label="Previous slide"
            className="carousel-nav-btn carousel-nav-prev"
            style={{
              position: 'absolute',
              left: '-14px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              backgroundColor: '#0284C7',
              color: '#FFFFFF',
              border: 'none',
              cursor: canScrollLeft ? 'pointer' : 'default',
              opacity: canScrollLeft ? 1 : 0.4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)',
              zIndex: 10,
              transition: 'transform 0.2s ease, background-color 0.2s ease, opacity 0.2s ease',
            }}
          >
            <ChevronLeft size={24} strokeWidth={2.5} />
          </button>

          {/* Right Arrow Button */}
          <button
            type="button"
            onClick={() => scrollByCard('right')}
            disabled={!canScrollRight}
            aria-label="Next slide"
            className="carousel-nav-btn carousel-nav-next"
            style={{
              position: 'absolute',
              right: '-14px',
              top: '50%',
              transform: 'translateY(-50%)',
              width: '46px',
              height: '46px',
              borderRadius: '50%',
              backgroundColor: '#0284C7',
              color: '#FFFFFF',
              border: 'none',
              cursor: canScrollRight ? 'pointer' : 'default',
              opacity: canScrollRight ? 1 : 0.4,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 14px rgba(2, 132, 199, 0.35)',
              zIndex: 10,
              transition: 'transform 0.2s ease, background-color 0.2s ease, opacity 0.2s ease',
            }}
          >
            <ChevronRight size={24} strokeWidth={2.5} />
          </button>

          {/* Scrolling Card Track */}
          <div
            ref={scrollRef}
            className="expertise-slider-track"
            style={{
              display: 'flex',
              gap: '24px',
              overflowX: 'auto',
              scrollSnapType: 'x mandatory',
              scrollBehavior: 'smooth',
              padding: '16px 4px 24px 4px',
              scrollbarWidth: 'none',
              msOverflowStyle: 'none',
            }}
          >
            {slides.map((slide, idx) => {
              const isFirst = idx === activeIndex;
              return (
                <div
                  key={slide.id || idx}
                  className={`expertise-slide-card ${isFirst ? 'active-card' : ''}`}
                  style={{
                    position: 'relative',
                    overflow: 'hidden',
                    flex: '0 0 auto',
                    scrollSnapAlign: 'start',
                    backgroundColor: '#E2E8F0',
                    border: isFirst ? '1px solid rgba(2, 132, 199, 0.45)' : '1px solid rgba(203, 213, 225, 0.8)',
                    borderRadius: '14px',
                    padding: '170px 16px 16px 16px',
                    display: 'flex',
                    flexDirection: 'column',
                    minHeight: '590px',
                    boxShadow: isFirst
                      ? '0 16px 36px -6px rgba(7, 20, 38, 0.16)'
                      : '0 6px 18px -4px rgba(7, 20, 38, 0.08)',
                    transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {/* Real Full-Bleed Industry Background Photo */}
                  {slide.image && (
                    <img
                      src={slide.image}
                      alt={slide.title}
                      loading="lazy"
                      className="expertise-card-bg-img"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: 'center',
                        zIndex: 0,
                        transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />
                  )}

                  {/* Frosted White Translucent Inner Panel (Matching Reference Design) */}
                  <div
                    className="expertise-frosted-panel"
                    style={{
                      position: 'relative',
                      zIndex: 2,
                      flex: 1,
                      backgroundColor: 'rgba(255, 255, 255, 0.86)',
                      backdropFilter: 'blur(10px) saturate(140%)',
                      WebkitBackdropFilter: 'blur(10px) saturate(140%)',
                      borderRadius: '12px',
                      padding: '26px 24px 22px 24px',
                      border: '1px solid rgba(255, 255, 255, 0.75)',
                      boxShadow: '0 8px 24px rgba(7, 20, 38, 0.08)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      transition: 'background-color 0.3s ease',
                    }}
                  >
                    <div>
                      {/* Bold Dark Numbered Title */}
                      <h3
                        style={{
                          fontFamily: 'var(--font-heading)',
                          fontSize: 'clamp(1.5rem, 2vw, 1.9rem)',
                          fontWeight: 800,
                          color: '#0B1F3A',
                          lineHeight: 1.18,
                          letterSpacing: '-0.02em',
                          margin: '0 0 14px 0',
                        }}
                      >
                        {idx + 1}. {slide.title}
                      </h3>

                      {/* Crisp Dark Description */}
                      <p
                        style={{
                          fontSize: '0.92rem',
                          lineHeight: 1.68,
                          color: '#1E293B',
                          margin: 0,
                        }}
                      >
                        {slide.description}
                      </p>
                    </div>

                    {/* Card Bottom: Interactive Enquiry Trigger */}
                    <div
                      style={{
                        marginTop: '20px',
                        paddingTop: '14px',
                        borderTop: '1px solid rgba(15, 23, 42, 0.08)',
                      }}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (onSelectIndustry) {
                            onSelectIndustry(slide.title);
                          }
                          const target = document.getElementById('industry-enquiry');
                          if (target) {
                            target.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: 0,
                          cursor: 'pointer',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '6px',
                          fontSize: '0.85rem',
                          fontWeight: 700,
                          color: '#0284C7',
                          transition: 'gap 0.2s ease, color 0.2s ease',
                        }}
                        className="slide-enquire-btn"
                      >
                        <span>Enquire for this Sector</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Carousel Pagination Dots & Counter */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '32px',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {slides.map((_, dotIdx) => (
              <button
                key={dotIdx}
                type="button"
                onClick={() => scrollToIndex(dotIdx)}
                aria-label={`Go to slide ${dotIdx + 1}`}
                style={{
                  width: activeIndex === dotIdx ? '28px' : '8px',
                  height: '8px',
                  borderRadius: '4px',
                  backgroundColor: activeIndex === dotIdx ? '#0284C7' : '#BAE6FD',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  transition: 'all 0.25s ease',
                }}
              />
            ))}
          </div>

          <div
            style={{
              fontSize: '0.85rem',
              color: 'var(--ink)',
              fontWeight: 600,
            }}
          >
            Showing <strong style={{ color: 'var(--navy-900)' }}>{activeIndex + 1}</strong> of{' '}
            <strong style={{ color: 'var(--navy-900)' }}>{slides.length}</strong> sectors
          </div>
        </div>
      </div>

      {/* Responsive Styles */}
      <style>{`
        .expertise-slider-track::-webkit-scrollbar {
          display: none;
        }
        .expertise-slide-card {
          width: calc((100% - 48px) / 3);
        }
        @media (max-width: 1024px) {
          .expertise-slide-card {
            width: calc((100% - 24px) / 2);
          }
        }
        @media (max-width: 640px) {
          .expertise-slide-card {
            width: calc(100% - 32px);
          }
          .carousel-nav-prev {
            left: -8px !important;
          }
          .carousel-nav-next {
            right: -8px !important;
          }
        }
        .expertise-slide-card:hover {
          border-color: rgba(2, 132, 199, 0.75) !important;
          box-shadow: 0 20px 40px -8px rgba(7, 20, 38, 0.22) !important;
          transform: translateY(-4px);
        }
        .expertise-slide-card:hover .expertise-card-bg-img {
          transform: scale(1.05);
        }
        .expertise-slide-card:hover .expertise-frosted-panel {
          background-color: rgba(255, 255, 255, 0.92) !important;
        }
        .slide-enquire-btn:hover {
          gap: 10px !important;
          color: #0369A1 !important;
        }
        .carousel-nav-btn:hover:not(:disabled) {
          transform: translateY(-50%) scale(1.08) !important;
          background-color: #0369A1 !important;
        }
      `}</style>
    </section>
  );
}
