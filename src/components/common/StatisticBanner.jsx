import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const bannerSlides = [
  {
    id: 1,
    title: 'Delivering Reliable\nEquestrian Gear\nAcross The Globe',
    image: '/assets/f3dz4BqlpN93sqOVI8ea1cnJO2U.jpg',
    bgPosition: '64.7% 0.9%',
    stats: [
      { value: '7,000+', label: 'Sq. Metre Facility' },
      { value: '50+', label: 'Advanced Machines' },
      { value: '5+', label: 'Years Export Experience' },
      { value: '4+', label: 'Key Global Markets (USA, DE, UK, AU)' }
    ]
  },
  {
    id: 2,
    title: 'State-of-the-Art\nManufacturing Plant\nIn Kanpur, India',
    image: '/assets/UaT73cZOiccTAaBv8jCSnfCPqo.jpg',
    bgPosition: 'center 40%',
    stats: [
      { value: '50+', label: 'Specialized Pattern Machines' },
      { value: '100%', label: 'In-House Quality Control' },
      { value: '7,000+', label: 'Sq. Metre Factory Floor' },
      { value: 'ISO 9001', label: 'Certified Operations' }
    ]
  },
  {
    id: 3,
    title: 'Precision Cutting &\nComputerized Quilting\nProduction Lines',
    image: '/assets/bINQtdew4V4yRnkGBSKy5npets.jpg',
    bgPosition: 'center 35%',
    stats: [
      { value: '15,000+', label: 'Monthly Rug Capacity' },
      { value: '100+', label: 'Master Craftsmen & Technicians' },
      { value: '0%', label: 'Defect Tolerance Policy' },
      { value: '24-48h', label: 'Rapid Sample Turnaround' }
    ]
  }
];

export default function StatisticBanner() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % bannerSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  const slide = bannerSlides[current];

  const handlePrev = (e) => {
    e.stopPropagation();
    setCurrent((prev) => (prev - 1 + bannerSlides.length) % bannerSlides.length);
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setCurrent((prev) => (prev + 1) % bannerSlides.length);
  };

  return (
    <section
      style={{
        backgroundColor: '#ffffff',
        padding: '0 0 80px 0',
        position: 'relative'
      }}
    >
      <div className="container">
        <div
          style={{
            position: 'relative',
            borderRadius: 'clamp(20px, 3vw, 32px)',
            overflow: 'hidden',
            minHeight: 'clamp(480px, 55vw, 560px)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            padding: 'clamp(36px, 5vw, 64px) clamp(24px, 4.5vw, 56px)',
            boxShadow: '0 20px 48px rgba(0, 0, 0, 0.08)'
          }}
        >
          {/* Background Images with Crossfade */}
          <AnimatePresence mode="wait">
            <motion.img
              key={slide.id}
              src={slide.image}
              alt={slide.title}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: slide.bgPosition || 'center center',
                zIndex: 0
              }}
            />
          </AnimatePresence>

          {/* Dark Contrast Gradient Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.22) 45%, rgba(0, 0, 0, 0.75) 100%)',
              zIndex: 1,
              pointerEvents: 'none'
            }}
          />

          {/* Top-Right Decorative Geometric SVG */}
          <img
            src="/assets/uHnL6qJH0nVenXOCyR7Jgek4E.svg"
            alt="Decorative Element"
            style={{
              position: 'absolute',
              top: 0,
              right: 0,
              width: 'clamp(180px, 28vw, 345px)',
              height: 'auto',
              pointerEvents: 'none',
              zIndex: 2,
              opacity: 0.88
            }}
          />

          {/* Top / Main Heading */}
          <div style={{ position: 'relative', zIndex: 3, maxWidth: '680px' }}>
            <AnimatePresence mode="wait">
              <motion.h2
                key={`title-${slide.id}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  fontSize: 'clamp(2.3rem, 5.2vw, 4.2rem)',
                  fontWeight: 800,
                  lineHeight: 1.08,
                  color: '#ffffff',
                  fontFamily: 'var(--font-heading)',
                  letterSpacing: '-0.025em',
                  margin: 0,
                  whiteSpace: 'pre-line',
                  textShadow: '0 2px 18px rgba(0, 0, 0, 0.4)'
                }}
              >
                {slide.title}
              </motion.h2>
            </AnimatePresence>
          </div>

          {/* Bottom Stats Row & Navigation */}
          <div
            style={{
              position: 'relative',
              zIndex: 3,
              marginTop: 'clamp(40px, 6vw, 64px)'
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={`stats-${slide.id}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45 }}
                className="statistic-items-grid"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, 1fr)',
                  gap: 'clamp(16px, 2.5vw, 32px)',
                  alignItems: 'flex-start'
                }}
              >
                {slide.stats.map((item, index) => (
                  <div
                    key={index}
                    style={{
                      paddingLeft: index > 0 ? 'clamp(12px, 2vw, 24px)' : '0',
                      borderLeft: index > 0 ? '1px solid rgba(255, 255, 255, 0.22)' : 'none'
                    }}
                    className={`stat-column ${index > 0 ? 'stat-column-divider' : ''}`}
                  >
                    <div
                      style={{
                        fontSize: 'clamp(2.2rem, 4vw, 3.4rem)',
                        fontWeight: 800,
                        color: '#ffffff',
                        lineHeight: 1,
                        fontFamily: 'var(--font-heading)',
                        letterSpacing: '-0.02em',
                        textShadow: '0 2px 12px rgba(0, 0, 0, 0.35)',
                        marginBottom: '6px'
                      }}
                    >
                      {item.value}
                    </div>
                    <div
                      style={{
                        fontSize: 'clamp(0.85rem, 1.1vw, 0.98rem)',
                        color: 'rgba(255, 255, 255, 0.9)',
                        fontWeight: 500,
                        lineHeight: 1.35,
                        textShadow: '0 1px 6px rgba(0, 0, 0, 0.3)'
                      }}
                    >
                      {item.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>

            {/* Slide Navigation Controls (Arrows & Dots) */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginTop: '28px',
                paddingTop: '16px',
                borderTop: '1px solid rgba(255, 255, 255, 0.12)'
              }}
            >
              {/* Pagination Dots */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                {bannerSlides.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => setCurrent(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    style={{
                      width: current === idx ? '28px' : '8px',
                      height: '8px',
                      borderRadius: '9999px',
                      backgroundColor: current === idx ? '#f6be50' : 'rgba(255, 255, 255, 0.35)',
                      transition: 'all 0.3s ease',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0
                    }}
                  />
                ))}
              </div>

              {/* Prev / Next Buttons */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <button
                  onClick={handlePrev}
                  aria-label="Previous Slide"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(246, 190, 80, 0.3)';
                    e.currentTarget.style.borderColor = '#f6be50';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                  }}
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next Slide"
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    backdropFilter: 'blur(8px)',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(246, 190, 80, 0.3)';
                    e.currentTarget.style.borderColor = '#f6be50';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)';
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                  }}
                >
                  <ChevronRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 860px) {
          .statistic-items-grid {
            grid-template-columns: repeat(2, 1fr) !important;
            gap: 28px 20px !important;
          }
          .stat-column {
            padding-left: 0 !important;
            border-left: none !important;
          }
          .stat-column:nth-child(2),
          .stat-column:nth-child(4) {
            padding-left: 16px !important;
            border-left: 1px solid rgba(255, 255, 255, 0.22) !important;
          }
        }
        @media (max-width: 480px) {
          .statistic-items-grid {
            grid-template-columns: 1fr 1fr !important;
            gap: 24px 12px !important;
          }
        }
      `}</style>
    </section>
  );
}
