import React from 'react';
import { Link } from 'react-router-dom';
import { siteConfig } from '../../data/siteData';

export default function Footer({ onOpenContact }) {
  return (
    <footer
      style={{
        backgroundColor: '#070807',
        color: '#ffffff',
        position: 'relative',
        paddingTop: '80px',
        paddingBottom: '36px',
        overflow: 'hidden'
      }}
    >
      {/* Background Matrix Grid Accent with Glowing Amber Wireframe */}
      <div
        style={{
          position: 'absolute',
          top: '0',
          left: '50%',
          transform: 'translateX(-50%)',
          width: '100%',
          maxWidth: '1380px',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
          overflow: 'hidden',
          opacity: 0.85
        }}
      >
        <img
          src="/assets/NG1A8Man8ACGo6ckQH3OQJYJ6Z0.svg"
          alt="Decorative Background Grid"
          style={{
            position: 'absolute',
            top: '0',
            left: '10%',
            width: '820px',
            maxWidth: 'none',
            opacity: 0.95
          }}
        />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* Row 1: Location, Inquiry & Socials */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '40px',
            marginBottom: '64px'
          }}
          className="footer-top-row"
        >
          {/* Info Columns: Location & Inquiry */}
          <div
            style={{
              display: 'flex',
              gap: '70px',
              flexWrap: 'wrap'
            }}
            className="footer-info-cols"
          >
            {/* Location */}
            <div style={{ maxWidth: '340px' }}>
              <div
                style={{
                  color: '#f5bd47',
                  fontSize: '0.8rem',
                  fontWeight: '800',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  marginBottom: '14px'
                }}
              >
                LOCATION
              </div>
              <div
                style={{
                  color: 'rgba(255, 255, 255, 0.82)',
                  fontSize: '0.94rem',
                  lineHeight: '1.65',
                  fontFamily: 'var(--font-body)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '10px'
                }}
              >
                <div>
                  <span style={{ color: '#ffffff', fontWeight: '700' }}>Office Address: </span>
                  {siteConfig.officeAddress}
                </div>
                <div>
                  <span style={{ color: '#ffffff', fontWeight: '700' }}>Works Address: </span>
                  {siteConfig.worksAddress}
                </div>
              </div>
            </div>

            {/* Inquiry */}
            <div>
              <div
                style={{
                  color: '#f5bd47',
                  fontSize: '0.8rem',
                  fontWeight: '800',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  marginBottom: '14px'
                }}
              >
                INQUIRY
              </div>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '6px'
                }}
              >
                <a
                  href={`mailto:${siteConfig.email}`}
                  style={{
                    color: 'rgba(255, 255, 255, 0.82)',
                    fontSize: '0.94rem',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#f5bd47')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.82)')}
                >
                  {siteConfig.email}
                </a>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`}
                  style={{
                    color: 'rgba(255, 255, 255, 0.82)',
                    fontSize: '0.94rem',
                    textDecoration: 'none',
                    transition: 'color 0.2s ease'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#f5bd47')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'rgba(255, 255, 255, 0.82)')}
                >
                  {siteConfig.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Social Icons (Round Outlines) */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px'
            }}
          >
            {[
              {
                name: 'Instagram',
                href: 'https://www.instagram.com/vicron.overseas?rpxt=MWJkaDdkZW43NTl0bA%3D%3D&utm_source=qr',
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                  </svg>
                )
              },
              {
                name: 'LinkedIn',
                href: 'https://www.linkedin.com/in/madhur-pandey-bb7943340',
                icon: (
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                )
              },
              {
                name: 'WhatsApp',
                href: `https://wa.me/917983791314`,
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                )
              },
              {
                name: 'Website',
                href: 'https://www.vicronoverseas.com',
                icon: (
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                )
              }
            ].map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                  backgroundColor: 'rgba(255, 255, 255, 0.03)',
                  color: '#ffffff',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                  transition: 'all 0.25s ease'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#f5bd47';
                  e.currentTarget.style.color = '#f5bd47';
                  e.currentTarget.style.backgroundColor = 'rgba(245, 189, 71, 0.12)';
                  e.currentTarget.style.transform = 'translateY(-3px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.22)';
                  e.currentTarget.style.color = '#ffffff';
                  e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.03)';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Row 2: Brand Header & Rotating Badge with Nav Links */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            flexWrap: 'wrap',
            gap: '48px',
            marginBottom: '52px'
          }}
          className="footer-middle-row"
        >
          {/* Left: Brand Logo & Mission / Manufacturing Bio */}
          <div style={{ maxWidth: '520px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '18px', marginBottom: '18px' }}>
              <img
                src="/assets/vicron-logo-white-bold.png"
                alt="Vicron Overseas Logo"
                style={{
                  height: 'clamp(50px, 6vw, 68px)',
                  width: 'clamp(50px, 6vw, 68px)',
                  objectFit: 'contain',
                  flexShrink: 0,
                  filter: 'drop-shadow(0 2px 10px rgba(0, 0, 0, 0.6))'
                }}
              />
              <h2
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.2rem, 4.5vw, 3.6rem)',
                  fontWeight: '800',
                  letterSpacing: '0.06em',
                  color: '#ffffff',
                  textTransform: 'uppercase',
                  lineHeight: 1.05,
                  margin: 0
                }}
              >
                VICRON OVERSEAS
              </h2>
            </div>
            <p
              style={{
                color: 'rgba(255, 255, 255, 0.72)',
                fontSize: '0.96rem',
                lineHeight: '1.65',
                margin: 0
              }}
            >
              A premier equestrian gear manufacturer and exporter based in Kanpur, India. Specializing in high-performance horse rugs, equestrian bags, halters, and saddle pads for global equestrian brands.
            </p>
          </div>

          {/* Right: Circular Rotating Brand Badge & Navigation Links */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-end',
              gap: '28px'
            }}
            className="footer-right-col"
          >
            {/* Rotating Circular Stamp Badge */}
            <div
              style={{
                position: 'relative',
                width: '136px',
                height: '136px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              {/* Revolving Circular Text SVG */}
              <svg
                viewBox="0 0 140 140"
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  animation: 'spinBadgeSlow 18s linear infinite'
                }}
              >
                <defs>
                  <path
                    id="footerCirclePathBadge"
                    d="M 70, 70 m -50, 0 a 50,50 0 1,1 100,0 a 50,50 0 1,1 -100,0"
                    fill="none"
                  />
                </defs>
                <text
                  fill="rgba(255, 255, 255, 0.92)"
                  fontSize="8.8"
                  fontWeight="600"
                  letterSpacing="0.22em"
                >
                  <textPath href="#footerCirclePathBadge" startOffset="0%">
                    ISO 9001:2015 CERTIFIED · VICRON OVERSEAS ·
                  </textPath>
                </text>
              </svg>

              {/* Center Small Vicron Logo Emblem */}
              <img
                src="/assets/vicron-logo-white-bold.png"
                alt="Vicron Overseas Logo"
                style={{
                  width: '46%',
                  height: '46%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5))',
                  opacity: 0.95
                }}
              />
            </div>

            {/* Navigation Links */}
            <nav
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '32px',
                flexWrap: 'wrap'
              }}
              className="footer-nav"
            >
              <Link
                to="/our-equipments"
                style={{
                  color: '#ffffff',
                  fontSize: '0.92rem',
                  fontWeight: '800',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#f5bd47')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
              >
                PRODUCTS
              </Link>
              <Link
                to="/certifications"
                style={{
                  color: '#ffffff',
                  fontSize: '0.92rem',
                  fontWeight: '800',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#f5bd47')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
              >
                CERTIFICATIONS
              </Link>
              <Link
                to="/contact-us"
                onClick={() => {
                  if (onOpenContact) onOpenContact('General Inquiry');
                }}
                style={{
                  color: '#ffffff',
                  fontSize: '0.92rem',
                  fontWeight: '800',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease'
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#f5bd47')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#ffffff')}
              >
                CONTACT
              </Link>
            </nav>
          </div>
        </div>

        {/* Row 3: Bottom Copyright & "Built by growitate" */}
        <div
          style={{
            paddingTop: '32px',
            borderTop: '1px solid rgba(255, 255, 255, 0.12)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            fontSize: '0.88rem',
            color: 'rgba(255, 255, 255, 0.65)'
          }}
        >
          <div>© {new Date().getFullYear()} Vicron Overseas. All rights reserved. Kanpur, Uttar Pradesh, India.</div>
          <div>Built by growitate</div>
        </div>
      </div>

      {/* Responsive Styles */}
      <style>{`
        @keyframes spinBadgeSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .spin-badge-anim {
          animation: spinBadgeSlow 20s linear infinite;
        }
        @media (max-width: 768px) {
          .footer-top-row {
            flex-direction: column;
            gap: 28px !important;
          }
          .footer-info-cols {
            gap: 36px !important;
          }
          .footer-middle-row {
            flex-direction: column;
            align-items: flex-start !important;
            gap: 36px !important;
          }
          .footer-right-col {
            align-items: flex-start !important;
            width: 100%;
          }
          .footer-nav {
            gap: 20px !important;
          }
        }
      `}</style>
    </footer>
  );
}
