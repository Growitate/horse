import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

const showcaseServices = [
  {
    id: 'horse-rugs-blankets',
    num: '01.',
    counter: '01/04',
    title: 'Turnout & Stable Horse Rugs',
    shortDescription: 'Heavy-duty 1680D/1200D/600D waterproof ripstop turnouts, Swedish combo models, and diamond-quilted stable blankets with thermal polyfills.',
    thumbnail: '/assets/VOTR-20263.jpg',
    fallbackThumbnail: '/assets/VOTR#20263.JPG',
    featuredImage: '/assets/VOTR-20263.jpg',
    fallbackFeaturedImage: '/assets/VOTR#20263.JPG',
    objectPosition: 'center 35%',
    link: '/our-equipments?category=Horse+Rugs+%26+Blankets'
  },
  {
    id: 'equestrian-bags-luggage',
    num: '02.',
    counter: '02/04',
    title: 'Equestrian Bags & Gear Carriers',
    shortDescription: 'Structured hardtop grooming totes, fur-lined canvas bridle bags, tall boot carriers, and hanging stable organizers engineered for durability.',
    thumbnail: '/assets/VOBB-6001.png',
    fallbackThumbnail: '/assets/VOBB#6001.png',
    featuredImage: '/assets/VOBB-6001.png',
    fallbackFeaturedImage: '/assets/VOBB#6001.png',
    objectPosition: 'center center',
    link: '/our-equipments?category=Equestrian+Bags'
  },
  {
    id: 'halters-lead-ropes',
    num: '03.',
    counter: '03/04',
    title: 'Ergonomic Halters & Lead Ropes',
    shortDescription: 'High-tensile PP webbing halters with anti-chafe neoprene and raccine padding, paired with rose gold, nickel, and matte coated hardware.',
    thumbnail: '/assets/VO-HL20001.jpg',
    fallbackThumbnail: '/assets/VO-HL20001.jpg',
    featuredImage: '/assets/VO-HL20001.jpg',
    fallbackFeaturedImage: '/assets/VO-HL20001.jpg',
    objectPosition: 'center center',
    link: '/our-equipments?category=Halters+%26+Lead+Ropes'
  },
  {
    id: 'luxury-saddle-pads',
    num: '04.',
    counter: '04/04',
    title: 'Luxury & Performance Saddle Pads',
    shortDescription: 'Satin crystal crown pads, heavy cotton drill pads, faux fur collar glitter pads, and anti-slip silicone grip pads with moisture air-mesh.',
    thumbnail: '/assets/VOSP-5001.png',
    fallbackThumbnail: '/assets/VOSP#5001.png',
    featuredImage: '/assets/VOSP-5001.png',
    fallbackFeaturedImage: '/assets/VOSP#5001.png',
    objectPosition: 'center center',
    link: '/our-equipments?category=Saddle+Pads'
  }
];

export default function ServicesShowcase({ onOpenContact }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const activeService = showcaseServices[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + showcaseServices.length) % showcaseServices.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % showcaseServices.length);
  };

  return (
    <section
      style={{
        backgroundColor: '#ffffff',
        padding: '90px 0 100px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(300px, 1fr) 1.15fr',
            gap: 'clamp(32px, 5vw, 64px)',
            alignItems: 'stretch'
          }}
          className="services-showcase-grid"
        >
          {/* LEFT COLUMN */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            {/* Decorative Subtle Framer Grid SVG in background */}
            <div
              style={{
                position: 'absolute',
                top: '-20px',
                right: '-10px',
                width: '365px',
                maxWidth: '90%',
                pointerEvents: 'none',
                zIndex: 0,
                opacity: 0.95
              }}
            >
              <img
                src="/assets/hoIFOpo4JgGoWAU7WdyYgNafDg.svg"
                alt=""
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>

            {/* Main Content Area */}
            <div style={{ position: 'relative', zIndex: 2 }}>
              {/* Badge */}
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  padding: '7px 18px',
                  borderRadius: '9999px',
                  backgroundColor: '#f8f8f8',
                  border: '1px solid rgba(0, 0, 0, 0.08)',
                  fontSize: '0.88rem',
                  fontWeight: '600',
                  color: '#1a1a1a',
                  marginBottom: '20px'
                }}
              >
                <span>Manufacturing Capabilities</span>
              </div>

              {/* Headline */}
              <h2
                style={{
                  fontSize: 'clamp(2.2rem, 4vw, 3.5rem)',
                  fontWeight: '800',
                  lineHeight: 1.12,
                  letterSpacing: '-0.025em',
                  color: '#111111',
                  marginBottom: '18px',
                  maxWidth: '540px'
                }}
              >
                Where Precision Equestrian Craftsmanship Begins
              </h2>

              {/* Subheading Description */}
              <p
                style={{
                  color: '#575758',
                  fontSize: '1rem',
                  lineHeight: 1.6,
                  maxWidth: '490px',
                  marginBottom: '28px'
                }}
              >
                We partner with international brands, wholesalers, and tack retailers to engineer world-class horse rugs, bags, halters, and saddle pads from our 7,000+ sq. metre facility in Kanpur, India.
              </p>

              {/* Action Buttons */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '12px',
                  marginBottom: '36px'
                }}
              >
                <Link
                  to="/our-equipments"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '13px 26px',
                    backgroundColor: '#111111',
                    color: '#ffffff',
                    borderRadius: '9999px',
                    fontWeight: '700',
                    fontSize: '0.92rem',
                    boxShadow: '0 4px 14px rgba(0, 0, 0, 0.1)',
                    transition: 'all 0.25s ease',
                    textDecoration: 'none'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#2a2a2a';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#111111';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <span>View Products</span>
                  <ArrowUpRight size={16} />
                </Link>

                <button
                  onClick={() => onOpenContact && onOpenContact('Services Inquiry')}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    padding: '13px 26px',
                    backgroundColor: '#ffcb66',
                    color: '#111111',
                    borderRadius: '9999px',
                    fontWeight: '700',
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    border: 'none',
                    boxShadow: '0 4px 14px rgba(255, 203, 102, 0.35)',
                    transition: 'all 0.25s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#f7be52';
                    e.currentTarget.style.transform = 'translateY(-2px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = '#ffcb66';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  <span>Request Quote</span>
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>

            {/* 4 Interactive Thumbnails (Bottom Row) */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 'clamp(8px, 1.5vw, 12px)',
                marginTop: 'auto'
              }}
            >
              {showcaseServices.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveIndex(idx)}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      gap: '6px',
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                    aria-label={`Select ${item.title}`}
                  >
                    <span
                      style={{
                        fontSize: '0.82rem',
                        fontWeight: '600',
                        color: isSelected ? '#111111' : '#888888',
                        paddingLeft: '2px',
                        transition: 'color 0.2s ease'
                      }}
                    >
                      {item.num}
                    </span>
                    <div
                      style={{
                        width: '100%',
                        aspectRatio: '1/1',
                        borderRadius: '14px',
                        overflow: 'hidden',
                        position: 'relative',
                        backgroundColor: '#f5f5f5',
                        border: isSelected ? '2px solid #111111' : '2px solid transparent',
                        boxShadow: isSelected
                          ? '0 6px 16px rgba(0, 0, 0, 0.18)'
                          : '0 2px 8px rgba(0, 0, 0, 0.06)',
                        transform: isSelected ? 'scale(1.03)' : 'scale(1)',
                        transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
                      }}
                    >
                      <img
                        src={item.thumbnail}
                        alt={item.title}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          if (item.fallbackThumbnail && e.target.src !== item.fallbackThumbnail) {
                            e.target.src = item.fallbackThumbnail;
                          }
                        }}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          objectPosition: item.objectPosition || 'center',
                          filter: isSelected ? 'grayscale(0%)' : 'grayscale(10%)',
                          transition: 'filter 0.25s ease'
                        }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN: Large Featured Showcase Card */}
          <div
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              height: 'clamp(420px, 55vw, 580px)',
              minHeight: '400px',
              backgroundColor: '#1b1b1b',
              boxShadow: '0 20px 48px rgba(0, 0, 0, 0.1)'
            }}
            className="services-featured-card"
          >
            {/* Background Image with Crossfade Animation */}
            <AnimatePresence mode="wait">
              <motion.img
                key={activeService.id}
                src={activeService.featuredImage}
                alt={activeService.title}
                onError={(e) => {
                  if (activeService.fallbackFeaturedImage && e.target.src !== activeService.fallbackFeaturedImage) {
                    e.target.src = activeService.fallbackFeaturedImage;
                  }
                }}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: 'easeOut' }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: activeService.objectPosition || 'center'
                }}
              />
            </AnimatePresence>

            {/* Subtle Gradient Shade at the bottom */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(0,0,0,0.02) 40%, rgba(0,0,0,0.45) 100%)',
                pointerEvents: 'none'
              }}
            />

            {/* TOP RIGHT: Rotating Circular Agency Stamp Badge */}
            <div
              style={{
                position: 'absolute',
                top: 'clamp(14px, 2.5vw, 24px)',
                right: 'clamp(14px, 2.5vw, 24px)',
                width: 'clamp(90px, 12vw, 128px)',
                height: 'clamp(90px, 12vw, 128px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                pointerEvents: 'none'
              }}
              className="services-stamp-badge"
            >
              {/* Rotating Circular Text SVG */}
              <svg
                viewBox="0 0 140 140"
                style={{
                  position: 'absolute',
                  width: '100%',
                  height: '100%',
                  animation: 'spinAgencyBadge 18s linear infinite'
                }}
              >
                <defs>
                  <path
                    id="circlePathBadge"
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
                  <textPath href="#circlePathBadge" startOffset="0%">
                    ISO 9001:2015 CERTIFIED · VICRON OVERSEAS ·
                  </textPath>
                </text>
              </svg>

              {/* Center Vicron Brand Logo Emblem */}
              <img
                src="/assets/vicron-logo-white.png"
                alt="Vicron Overseas Emblem"
                style={{
                  width: '42%',
                  height: '42%',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.5))',
                  opacity: 0.96
                }}
              />
            </div>

            {/* BOTTOM: Floating White Content Card */}
            <div
              style={{
                position: 'absolute',
                bottom: 'clamp(12px, 2vw, 18px)',
                left: 'clamp(12px, 2vw, 18px)',
                right: 'clamp(12px, 2vw, 18px)',
                zIndex: 10,
                backgroundColor: '#ffffff',
                borderRadius: '16px',
                padding: 'clamp(16px, 3vw, 24px) clamp(18px, 3.5vw, 28px)',
                boxShadow: '0 12px 36px rgba(0, 0, 0, 0.12)'
              }}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeService.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3
                    style={{
                      fontSize: 'clamp(1.15rem, 2vw, 1.45rem)',
                      fontWeight: '800',
                      color: '#111111',
                      marginBottom: '6px',
                      letterSpacing: '-0.02em'
                    }}
                  >
                    {activeService.title}
                  </h3>
                  <p
                    style={{
                      color: '#575758',
                      fontSize: 'clamp(0.85rem, 1.1vw, 0.92rem)',
                      lineHeight: 1.5,
                      marginBottom: '16px'
                    }}
                  >
                    {activeService.shortDescription}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Bottom Row with "Inquire Now" link and "< 01/04 >" slider controls */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingTop: '4px'
                }}
              >
                <button
                  onClick={() => onOpenContact && onOpenContact(activeService.title)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#111111',
                    fontSize: '0.92rem',
                    fontWeight: '700',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'gap 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.gap = '10px';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.gap = '6px';
                  }}
                >
                  <span>Inquire Now</span>
                  <ArrowUpRight size={16} />
                </button>

                {/* Slider Controls: < 01/04 > */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <button
                    onClick={handlePrev}
                    aria-label="Previous Service"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      background: 'none',
                      border: 'none',
                      color: '#333333',
                      cursor: 'pointer',
                      transition: 'background 0.2s ease, transform 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.06)';
                      e.currentTarget.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    <ChevronLeft size={16} />
                  </button>

                  <span
                    style={{
                      fontSize: '0.86rem',
                      fontWeight: '600',
                      color: '#666666',
                      padding: '0 4px',
                      letterSpacing: '0.04em'
                    }}
                  >
                    {activeService.counter}
                  </span>

                  <button
                    onClick={handleNext}
                    aria-label="Next Service"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: '30px',
                      height: '30px',
                      borderRadius: '50%',
                      background: 'none',
                      border: 'none',
                      color: '#333333',
                      cursor: 'pointer',
                      transition: 'background 0.2s ease, transform 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'rgba(0, 0, 0, 0.06)';
                      e.currentTarget.style.transform = 'scale(1.1)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'transparent';
                      e.currentTarget.style.transform = 'scale(1)';
                    }}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Styles & Animation */}
      <style>{`
        @keyframes spinAgencyBadge {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }
        @media (max-width: 960px) {
          .services-showcase-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .services-featured-card {
            min-height: 440px !important;
          }
        }
        @media (max-width: 580px) {
          .services-featured-card {
            min-height: 380px !important;
          }
        }
      `}</style>
    </section>
  );
}
