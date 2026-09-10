import React from 'react';
import { Check } from 'lucide-react';
import { siteConfig } from '../../data/siteData';

export default function ContactBanner({ onOpenContact }) {
  return (
    <section
      style={{
        backgroundColor: '#ffffff',
        padding: '80px 0 90px',
        position: 'relative'
      }}
    >
      <div className="container">
        {/* Outer Banner Card */}
        <div
          style={{
            position: 'relative',
            borderRadius: '32px',
            overflow: 'hidden',
            minHeight: '620px',
            backgroundImage: 'url(/assets/nzI137CfxllkvPXf3YuDbzLyY.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center right',
            display: 'flex',
            alignItems: 'center',
            padding: 'clamp(24px, 4vw, 44px)',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.08)'
          }}
          className="contact-banner-outer"
        >
          {/* Dark Image Overlay for Contrast */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(90deg, rgba(0,0,0,0.15) 0%, rgba(0,0,0,0.05) 50%, rgba(0,0,0,0.2) 100%)',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />

          {/* Top-Right Rotating Agency Stamp Badge */}
          <div
            style={{
              position: 'absolute',
              top: '36px',
              right: '48px',
              width: '136px',
              height: '136px',
              zIndex: 3,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              pointerEvents: 'none'
            }}
            className="contact-rotating-stamp"
          >
            {/* Rotating Circular Text */}
            <img
              src="/assets/H3krHVPuwquXZERbYZl2CuJuDqM.svg"
              alt="Award Winning Agency Since 2022"
              className="spin-badge-anim"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.4))'
              }}
            />
            {/* Center Emblem */}
            <img
              src="/assets/ZI3ASkn0aIHMXM6OwTWd0WWPsWk.svg"
              alt="Vicron Emblem"
              style={{
                position: 'absolute',
                width: '38px',
                height: '38px',
                objectFit: 'contain',
                filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.4))'
              }}
            />
          </div>

          {/* Left Floating Golden Yellow Card */}
          <div
            style={{
              position: 'relative',
              zIndex: 4,
              backgroundColor: '#f6be50',
              borderRadius: '26px',
              padding: 'clamp(36px, 4.5vw, 52px) clamp(28px, 4vw, 44px)',
              maxWidth: '540px',
              width: '100%',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.15)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
            className="contact-yellow-card"
          >
            <div>
              {/* Outline Pill Badge */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '6px 18px',
                  borderRadius: '9999px',
                  border: '1px solid rgba(24, 28, 24, 0.35)',
                  backgroundColor: 'transparent',
                  marginBottom: '20px'
                }}
              >
                <span
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: '600',
                    color: '#1a1812',
                    letterSpacing: '0.01em'
                  }}
                >
                  Get In Touch
                </span>
              </div>

              {/* Main Heading */}
              <h2
                style={{
                  fontSize: 'clamp(2.1rem, 4vw, 3rem)',
                  fontWeight: '800',
                  color: '#121512',
                  lineHeight: 1.12,
                  letterSpacing: '-0.025em',
                  marginBottom: '16px'
                }}
              >
                Partner With India's<br />Premier Exporter
              </h2>

              {/* Description */}
              <p
                style={{
                  fontSize: '0.94rem',
                  lineHeight: 1.55,
                  color: '#2e2b22',
                  marginBottom: '24px',
                  maxWidth: '440px'
                }}
              >
                Direct manufacturing, custom OEM branding, and international bulk export of high-grade horse rugs, bags, halters, and saddle pads.
              </p>

              {/* Checklist with circular checkmarks */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '36px' }}>
                {[
                  '7,000+ sq. metre modern plant with 50+ machines',
                  'ISO 9001:2015 certified quality & rapid prototyping',
                  'Exporting to USA, Germany, UK & Australia'
                ].map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div
                      style={{
                        width: '20px',
                        height: '20px',
                        borderRadius: '50%',
                        backgroundColor: '#1b221b',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}
                    >
                      <Check size={12} color="#f6be50" strokeWidth={3} />
                    </div>
                    <span style={{ fontSize: '0.92rem', fontWeight: '600', color: '#1a1a14' }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom 2-Column Contact Info Row */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                gap: '20px',
                paddingTop: '20px',
                borderTop: '1px solid rgba(24, 28, 24, 0.15)'
              }}
            >
              {/* Call Us Column */}
              <div>
                <span
                  style={{
                    display: 'block',
                    fontSize: '0.75rem',
                    fontWeight: '800',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#3a3324',
                    marginBottom: '4px'
                  }}
                >
                  CALL US:
                </span>
                <a
                  href={`tel:${siteConfig.phone}`}
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: '800',
                    color: '#121512',
                    textDecoration: 'none'
                  }}
                >
                  {siteConfig.phone}
                </a>
              </div>

              {/* Write to Us Column */}
              <div>
                <span
                  style={{
                    display: 'block',
                    fontSize: '0.75rem',
                    fontWeight: '800',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: '#3a3324',
                    marginBottom: '4px'
                  }}
                >
                  WRITE TO US:
                </span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  style={{
                    fontSize: '0.96rem',
                    fontWeight: '800',
                    color: '#121512',
                    textDecoration: 'none',
                    wordBreak: 'break-all'
                  }}
                >
                  {siteConfig.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Styles & Animation */}
      <style>{`
        @keyframes spinAgencyBadge {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin-badge-anim {
          animation: spinAgencyBadge 18s linear infinite;
        }
        @media (max-width: 900px) {
          .contact-banner-outer {
            min-height: auto !important;
            padding: 24px !important;
          }
          .contact-rotating-stamp {
            display: none !important;
          }
          .contact-yellow-card {
            max-width: 100% !important;
          }
        }
      `}</style>
    </section>
  );
}
