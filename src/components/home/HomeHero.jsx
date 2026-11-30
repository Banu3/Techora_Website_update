import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight, ShieldCheck, Lock, Compass, Sparkles } from 'lucide-react';

const HERO_SLIDES = [
  {
    id: 1,
    align: 'left',
    eyebrow: '01 • TALENT ACQUISITION & SEARCH',
    headlineMain: 'Connecting the Right Talent',
    headlineAccent: 'with the Right Opportunities.',
    theme: 'serif-prestige',
    icon: Sparkles,
    description:
      'We specialize in identifying, attracting, and recruiting skilled professionals who align with your business goals. Our strategic approach helps organizations build high-performing teams and discover talent with the potential to lead and grow.',
    buttonText: 'Know More',
    buttonLink: '/services/recruitment',
    image: '/images/hero-1-handshake.webp',
    alt: 'Two corporate business executives exchanging a handshake in an executive boardroom',
  },
  {
    id: 2,
    align: 'left', // Executives are on the right; text on the left over the scenic window leaves faces completely clear
    eyebrow: '02 • STATUTORY PAYROLL MANAGEMENT',
    headlineMain: 'Payroll Excellence.',
    headlineAccent: 'Powered by Precision.',
    theme: 'geometric-vault',
    icon: ShieldCheck,
    description:
      'We deliver reliable payroll management solutions designed to ensure accurate salary processing, efficient administration, and confidential handling of employee information. Our structured approach helps businesses maintain payroll accuracy, support compliance requirements, and focus on their core operations.',
    buttonText: 'Know More',
    buttonLink: '/services/payroll',
    image: '/images/hero-4-recruiter-candidate.webp',
    alt: 'Senior executive interviewer conducting a candidate screening and evaluation',
  },
  {
    id: 3,
    align: 'right', // Real corporate leadership team assembled on the left; text on the right
    eyebrow: '03 • STRATEGIC TALENT ADVISORY',
    headlineMain: 'Connecting the Right Talent',
    headlineAccent: 'with the Right Opportunities.',
    theme: 'editorial-italic',
    icon: Sparkles,
    description:
      'We specialize in identifying, attracting, and recruiting skilled professionals who align with your business goals. Our strategic approach helps organizations build high-performing teams and discover talent with the potential to lead and grow.',
    buttonText: 'Know More',
    buttonLink: '/services/recruitment',
    image: '/images/home/hero-strategy-conference.webp',
    alt: 'Executive corporate leadership team assembled for strategic advisory and governance conference',
  },
  {
    id: 4,
    align: 'right', // Authentic executive boardroom conference; text on the right
    eyebrow: '04 • CORPORATE PAYROLL GOVERNANCE',
    headlineMain: 'Payroll Excellence.',
    headlineAccent: 'Powered by Precision.',
    theme: 'display-modern',
    icon: ShieldCheck,
    description:
      'We deliver reliable payroll management solutions designed to ensure accurate salary processing, efficient administration, and confidential handling of employee information. Our structured approach helps businesses maintain payroll accuracy, support compliance requirements, and focus on their core operations.',
    buttonText: 'Know More',
    buttonLink: '/services/payroll',
    image: '/images/clients-meeting-room-v2.webp',
    alt: 'Corporate executives and advisors in institutional board meeting discussion',
  },
];

import { useSiteContent } from '../../context/SiteContentContext';

export default function HomeHero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState(null);
  const [transitionKey, setTransitionKey] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const totalSlides = HERO_SLIDES.length;

  const slides = HERO_SLIDES;

  // Preload all 4 corporate people images
  useEffect(() => {
    HERO_SLIDES.forEach((slide) => {
      const img = new Image();
      img.src = slide.image;
    });
  }, []);

  const changeSlide = useCallback((newIndex) => {
    if (newIndex === currentSlide) return;
    setPrevSlide(currentSlide);
    setCurrentSlide(newIndex);
    setTransitionKey((k) => k + 1);
    setIsTransitioning(true);
  }, [currentSlide]);

  const nextSlide = useCallback(() => {
    changeSlide((currentSlide + 1) % totalSlides);
  }, [changeSlide, currentSlide, totalSlides]);

  const prevSlideAction = useCallback(() => {
    changeSlide((currentSlide - 1 + totalSlides) % totalSlides);
  }, [changeSlide, currentSlide, totalSlides]);

  // Reset transition lock when the slower 1200ms shutter animation completes
  useEffect(() => {
    if (!isTransitioning) return;
    const timer = setTimeout(() => {
      setIsTransitioning(false);
      setPrevSlide(null);
    }, 1220);
    return () => clearTimeout(timer);
  }, [transitionKey, isTransitioning]);

  // Auto-advance every 6 seconds, paused on hover
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      nextSlide();
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const activeSlideData = HERO_SLIDES[currentSlide];

  return (
    <section
      role="region"
      aria-roledescription="carousel"
      aria-label="TECHORA Corporate Hero Slider"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      style={{
        position: 'relative',
        width: '100%',
        minHeight: '85vh',
        aspectRatio: '16/9',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        backgroundColor: 'var(--navy-950)',
      }}
      className="hero-slider-root"
    >
      {/* 1. Slow, Professional Top-to-Bottom Shutter Screen Drop (1200ms) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          overflow: 'hidden',
        }}
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isCurrent = idx === currentSlide;
          const isPrevious = idx === prevSlide;

          let zIndex = 1;
          let isVisible = false;
          let shouldAnimateShutter = false;

          if (isCurrent) {
            zIndex = 4;
            isVisible = true;
            shouldAnimateShutter = isTransitioning;
          } else if (isPrevious) {
            zIndex = 2; // Stays stationary below so new slide drops cleanly over it
            isVisible = true;
          }

          return (
            <div
              key={`${slide.id}-${isCurrent ? transitionKey : 'idle'}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${totalSlides}: ${slide.headlineMain} ${slide.headlineAccent}`}
              aria-hidden={!isCurrent}
              className={`hero-slide-pane ${shouldAnimateShutter ? 'slide-shutter-down' : ''}`}
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                zIndex,
                visibility: isVisible ? 'visible' : 'hidden',
                opacity: isVisible ? 1 : 0,
                willChange: shouldAnimateShutter ? 'clip-path' : 'auto',
              }}
            >
              <img
                src={slide.image}
                alt={slide.alt}
                width="1920"
                height="1080"
                loading={idx === 0 ? 'eager' : 'lazy'}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                className={shouldAnimateShutter ? 'slide-image-glider' : 'carousel-slide-img'}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 35%',
                }}
              />

              {/* Directional Overlay: Tailored to each image's negative space so the people/faces side is 100% CRYSTAL CLEAR transparent */}
              <div
                className={`hero-slide-directional-overlay overlay-${slide.align}`}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  zIndex: 2,
                  pointerEvents: 'none',
                }}
              />
            </div>
          );
        })}

        {/* Shutter Leading Beam Line traveling strictly from top to bottom (1200ms) */}
        {isTransitioning && (
          <div key={`beam-${transitionKey}`} className="shutter-edge-beam" aria-hidden="true" />
        )}
      </div>

      {/* 2. Content Container: Bespoke typography and design per slide */}
      <div
        className="container hero-content-container"
        style={{
          position: 'relative',
          zIndex: 8,
          paddingTop: '64px',
          paddingBottom: '88px',
          width: '100%',
          display: 'flex',
          justifyContent: activeSlideData.align === 'right' ? 'flex-end' : 'flex-start',
        }}
      >
        <div
          className={`hero-text-col hero-text-col-${activeSlideData.align}`}
          style={{
            maxWidth: '620px',
            width: '100%',
          }}
        >
          {slides.map((slide, idx) => {
            const isActive = idx === currentSlide;
            if (!isActive) return null;

            return (
              <div
                key={`text-${slide.id}-${transitionKey}`}
                className="hero-editorial-wrap"
              >
                {/* 1. Bold Clean Headline (Slightly larger font) */}
                <h1 className="hero-editorial-headline">
                  <span className="headline-main-text">{slide.headlineMain}</span>{' '}
                  <span className="headline-accent-text">{slide.headlineAccent}</span>
                </h1>

                {/* 3. Sleek Accent Line */}
                <div className="hero-editorial-bar" />

                {/* 4. Pure Flowing Description */}
                <p className="hero-editorial-desc">
                  {slide.description}
                </p>

                {/* 5. Transparent Glass Action Button ("Know More") */}
                <div className="hero-editorial-action">
                  <Link
                    to={slide.buttonLink}
                    className="btn-hero-transparent"
                  >
                    <span>{slide.buttonText}</span>
                    <ArrowRight size={18} className="btn-arrow" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. Transparent Glass Square Navigation Arrows (Slightly larger, frosted glass) */}
      <button
        type="button"
        onClick={prevSlideAction}
        className="ref-square-arrow ref-arrow-left"
        aria-label="Previous slide"
      >
        <ChevronLeft size={26} strokeWidth={2.4} />
      </button>

      <button
        type="button"
        onClick={nextSlide}
        className="ref-square-arrow ref-arrow-right"
        aria-label="Next slide"
      >
        <ChevronRight size={26} strokeWidth={2.4} />
      </button>

      {/* 4. Sleek Slide Progress Dots (Bottom Center) */}
      <div className="hero-bottom-dots" role="tablist" aria-label="Slide pagination">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={idx === currentSlide}
            aria-label={`Go to slide ${idx + 1}`}
            onClick={() => changeSlide(idx)}
            className={`slider-dot-btn ${idx === currentSlide ? 'active' : ''}`}
          />
        ))}
      </div>

      <style>{`
        /* ==========================================================================
           1. SLOW & FULLY PROFESSIONAL TOP-TO-BOTTOM SHUTTER DROP (1200ms)
           ========================================================================== */
        @keyframes shutterDropSlow {
          0% {
            clip-path: inset(0 0 100% 0);
          }
          100% {
            clip-path: inset(0 0 0% 0);
          }
        }

        .slide-shutter-down {
          animation: shutterDropSlow 1200ms cubic-bezier(0.65, 0, 0.15, 1) forwards;
        }

        /* Subtle vertical counter-glide for deep 3D optical perspective */
        @keyframes imageDropGlide {
          0% {
            transform: scale(1.05) translateY(-24px);
          }
          100% {
            transform: scale(1.00) translateY(0);
          }
        }

        .slide-image-glider {
          animation: imageDropGlide 1200ms cubic-bezier(0.65, 0, 0.15, 1) forwards;
          will-change: transform;
        }

        /* Shutter Leading Beam Rail (Sweeps smoothly from top to bottom over 1200ms) */
        @keyframes shutterBeamTravelSlow {
          0% {
            top: 0%;
            opacity: 1;
          }
          96% {
            top: 100%;
            opacity: 1;
          }
          100% {
            top: 100%;
            opacity: 0;
          }
        }

        .shutter-edge-beam {
          position: absolute;
          left: 0;
          width: 100%;
          height: 3px;
          background: linear-gradient(
            90deg,
            rgba(47, 164, 231, 0) 0%,
            rgba(47, 164, 231, 0.95) 15%,
            #FFFFFF 50%,
            rgba(47, 164, 231, 0.95) 85%,
            rgba(47, 164, 231, 0) 100%
          );
          box-shadow: 0 4px 24px rgba(47, 164, 231, 0.95), 0 2px 8px rgba(0, 0, 0, 0.7);
          pointer-events: none;
          z-index: 5;
          animation: shutterBeamTravelSlow 1200ms cubic-bezier(0.65, 0, 0.15, 1) forwards;
        }

        /* ==========================================================================
           2. DIRECTIONAL OVERLAYS (FACES ARE 100% UNTOUCHED AND BRIGHT)
           ========================================================================== */
        .overlay-left {
          background: linear-gradient(
            90deg,
            rgba(7, 20, 38, 0.95) 0%,
            rgba(7, 20, 38, 0.84) 34%,
            rgba(7, 20, 38, 0.18) 46%,
            transparent 54%
          );
        }

        .overlay-right {
          background: linear-gradient(
            270deg,
            rgba(7, 20, 38, 0.95) 0%,
            rgba(7, 20, 38, 0.84) 34%,
            rgba(7, 20, 38, 0.18) 46%,
            transparent 54%
          );
        }

        /* Gutter spacing to clear the side square arrows cleanly */
        .hero-text-col-left {
          margin-right: auto;
          margin-left: clamp(68px, 6vw, 100px);
          text-align: left;
        }

        .hero-text-col-right {
          margin-left: auto;
          margin-right: clamp(68px, 6vw, 100px);
          text-align: left;
        }

        /* ==========================================================================
           3. CHOREOGRAPHED STAGGERED SLIDE CONTENT REVEAL
           ========================================================================== */
        @keyframes heroRevealSlideUp {
          0% {
            opacity: 0;
            transform: translateY(28px);
            filter: blur(4px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
            filter: blur(0);
          }
        }

        @keyframes heroBarExpand {
          0% {
            opacity: 0;
            transform: scaleX(0);
          }
          100% {
            opacity: 1;
            transform: scaleX(1);
          }
        }

        @keyframes heroActionPop {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .hero-slide-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 14px;
          border-radius: 9999px;
          background: rgba(14, 165, 233, 0.15);
          border: 1px solid rgba(56, 189, 248, 0.35);
          color: #7dd3fc;
          font-family: var(--font-body);
          font-size: 0.75rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 16px;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          animation: contentCascadeDown 800ms cubic-bezier(0.16, 1, 0.3, 1) 80ms both;
        }

        .eyebrow-icon {
          color: #38bdf8;
        }

        /* ==========================================================================
           3. CLEAN EDITORIAL HERO TYPOGRAPHY (No Box, Pure Luxury Layout)
           ========================================================================== */
        .hero-editorial-wrap {
          width: 100%;
        }

        /* Category / Practice Tag */
        .hero-slide-tag {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 16px;
          border-radius: 9999px;
          background: rgba(56, 189, 248, 0.12);
          border: 1px solid rgba(56, 189, 248, 0.35);
          color: #7dd3fc;
          font-family: var(--font-body);
          font-size: 0.78rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 18px;
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.3);
        }

        .hero-slide-tag-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #38bdf8;
          box-shadow: 0 0 8px #38bdf8;
        }

        .hero-editorial-headline {
          font-family: var(--font-body) !important;
          font-size: clamp(2.15rem, 3.8vw, 3.25rem);
          font-weight: 800 !important;
          color: #FFFFFF;
          line-height: 1.15;
          letter-spacing: -0.025em;
          margin: 0 0 16px 0;
          text-shadow: 0 4px 30px rgba(0, 0, 0, 0.85);
          text-wrap: balance;
        }

        .hero-editorial-headline .headline-main-text {
          display: block;
          color: #FFFFFF;
          animation: heroRevealSlideUp 700ms cubic-bezier(0.16, 1, 0.3, 1) 120ms both;
        }

        .hero-editorial-headline .headline-accent-text {
          display: block;
          background: linear-gradient(135deg, #38bdf8 0%, #60a5fa 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          font-weight: 800;
          margin-top: 4px;
          animation: heroRevealSlideUp 720ms cubic-bezier(0.16, 1, 0.3, 1) 240ms both;
        }

        .hero-editorial-bar {
          width: 52px;
          height: 4px;
          background: linear-gradient(90deg, #38bdf8, #0066cc);
          border-radius: 2px;
          margin-bottom: 22px;
          box-shadow: 0 2px 14px rgba(56, 189, 248, 0.5);
          transform-origin: left center;
          animation: heroBarExpand 600ms cubic-bezier(0.16, 1, 0.3, 1) 340ms both;
        }

        .hero-editorial-desc {
          font-family: var(--font-body);
          font-size: clamp(1rem, 1.2vw, 1.125rem);
          line-height: 1.74;
          color: rgba(255, 255, 255, 0.94);
          text-shadow: 0 2px 16px rgba(0, 0, 0, 0.85);
          margin: 0 0 32px 0;
          text-wrap: pretty;
          max-width: 560px;
          animation: heroRevealSlideUp 720ms cubic-bezier(0.16, 1, 0.3, 1) 420ms both;
        }

        .hero-editorial-action {
          display: flex;
          align-items: center;
          animation: heroActionPop 680ms cubic-bezier(0.16, 1, 0.3, 1) 520ms both;
        }

        /* Transparent Glass Pill Action Button */
        .btn-hero-transparent {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          color: #FFFFFF !important;
          font-family: var(--font-body);
          font-size: 1.02rem;
          font-weight: 700;
          padding: 13px 34px;
          border-radius: 9999px;
          border: 1.5px solid rgba(255, 255, 255, 0.85);
          cursor: pointer;
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          text-decoration: none;
          letter-spacing: 0.01em;
        }

        .btn-hero-transparent:hover {
          background: rgba(255, 255, 255, 0.16);
          border-color: #38bdf8;
          color: #38bdf8 !important;
          transform: translateY(-2px);
          box-shadow: 0 10px 32px rgba(0, 0, 0, 0.45), 0 0 20px rgba(56, 189, 248, 0.4);
        }

        .btn-hero-transparent:hover .btn-arrow {
          transform: translateX(4px);
        }

        .btn-arrow {
          transition: transform 0.22s ease;
        }

        @media (max-width: 768px) {
          .hero-editorial-headline {
            font-size: 1.55rem;
          }
          .hero-editorial-desc {
            font-size: 0.9rem;
            margin-bottom: 22px;
          }
          .btn-hero-solid {
            width: 100%;
            padding: 12px 24px;
          }
        }

        /* ==========================================================================
           6. SKY-BLUE FROSTED GLASS ARROWS (Unified Left & Right Style)
           ========================================================================== */
        .ref-square-arrow {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          z-index: 15;
          width: 50px;
          height: 60px;
          border-radius: 6px;
          background: rgba(47, 164, 231, 0.28);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          color: #FFFFFF;
          border: 1.5px solid rgba(56, 189, 248, 0.85);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35), 0 0 18px rgba(56, 189, 248, 0.25);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .ref-square-arrow:hover {
          background: rgba(47, 164, 231, 0.52);
          border-color: #7DD3FC;
          color: #FFFFFF;
          transform: translateY(-50%) scale(1.06);
          box-shadow: 0 12px 28px rgba(0, 0, 0, 0.45), 0 0 24px rgba(56, 189, 248, 0.55);
        }

        .ref-arrow-left {
          left: 0;
          border-left: none;
          border-top-left-radius: 0;
          border-bottom-left-radius: 0;
        }

        .ref-arrow-right {
          right: 0;
          border-right: none;
          border-top-right-radius: 0;
          border-bottom-right-radius: 0;
        }

        .hero-bottom-dots {
          position: absolute;
          bottom: 26px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 15;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 8px 14px;
          border-radius: 9999px;
          background: rgba(7, 20, 38, 0.38);
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.16);
        }

        @media (max-width: 900px) {
          .hero-slider-root {
            min-height: 75vh;
          }
          .hero-text-col-left,
          .hero-text-col-right {
            margin-left: auto;
            margin-right: auto;
            text-align: left;
            max-width: 92%;
          }
          .hero-headline {
            font-size: 2.1rem !important;
          }
          .overlay-left,
          .overlay-right {
            background: linear-gradient(
              180deg,
              rgba(7, 20, 38, 0.7) 0%,
              rgba(7, 20, 38, 0.9) 70%,
              rgba(7, 20, 38, 0.98) 100%
            );
          }
          .ref-square-arrow {
            width: 44px;
            height: 48px;
          }
        }
      `}</style>
    </section>
  );
}
