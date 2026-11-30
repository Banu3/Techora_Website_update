import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from './ScrollReveal';

export default function WelcomeIntro() {
  const eyebrow = 'WELCOME TO TECHORA';
  const title = 'Connecting Talent. Enabling Business Excellence.';
  const bodyText =
    'At Techora, we empower businesses through strategic recruitment solutions that connect organizations with skilled professionals and future leaders. Complementing our recruitment expertise, we deliver reliable payroll management services focused on accuracy, efficiency, and confidentiality. Our commitment is to help businesses build stronger teams, streamline workforce operations, and achieve sustainable growth.';

  return (
    <section
      style={{
        background: 'radial-gradient(circle at 50% 0%, rgba(224, 242, 254, 0.45) 0%, rgba(255, 255, 255, 1) 62%)',
        padding: '104px 24px',
        borderBottom: '1px solid var(--line)',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
      }}
      className="welcome-section"
    >
      <div
        className="container"
        style={{
          maxWidth: '960px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
        }}
      >
        <ScrollReveal
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          {/* Eyebrow */}
          <p
            style={{
              fontFamily: 'var(--font-heading)',
              fontStyle: 'normal',
              fontSize: '0.875rem',
              color: 'var(--sky-600)',
              width: '100%',
              maxWidth: '100%',
              margin: '0 auto 16px auto',
              textAlign: 'center',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
            }}
          >
            {eyebrow}
          </p>

          {/* Heading matching Image 1 */}
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.1rem, 3.6vw, 3rem)',
              color: 'var(--navy-900)',
              fontWeight: 700,
              lineHeight: 1.22,
              letterSpacing: '-0.02em',
              margin: '0 auto 24px auto',
              maxWidth: '860px',
              width: '100%',
              textAlign: 'center',
              textWrap: 'balance',
            }}
          >
            {title}
          </h2>

          {/* Paragraph matching Image 1 */}
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(1.08rem, 1.25vw, 1.1875rem)',
              lineHeight: 1.82,
              color: '#1e293b',
              fontWeight: 400,
              maxWidth: '920px',
              width: '100%',
              margin: '0 auto 36px auto',
              textAlign: 'center',
              textWrap: 'pretty',
            }}
          >
            {bodyText}
          </p>

          {/* Lloyds-Style Rounded Outline Action Button */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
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
        </ScrollReveal>
      </div>
    </section>
  );
}
