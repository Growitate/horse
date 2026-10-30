import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    num: "01",
    badge: "VICRON OVERSEAS • EXPORT & OEM",
    title: "Precision Crafted\nEquestrian Gear",
    subheading: "Manufactured for Global Brands",
    description: "Specializing in premium turnout & stable horse rugs, equestrian bags, halters, and saddle pads engineered in Kanpur, India.",
    image: "/assets/hero-banner-main.png",
    bgPosition: "center 40%"
  },
  {
    id: 2,
    num: "02",
    badge: "BESPOKE OEM & PRIVATE LABEL",
    title: "Custom OEM &\nPrivate Label Solutions",
    subheading: "Tailored to Your Brand Specifications",
    description: "From custom fabric deniers and colorways to precision embroidery, silicone logos, and branded hardware for international labels.",
    image: "/assets/0waKbqeE9ncT9BRDL7gvN6916L8.jpg",
    bgPosition: "center 35%"
  },
  {
    id: 3,
    num: "03",
    badge: "DELIVERING WORLDWIDE",
    title: "Serving USA, UK,\nGermany & Australia",
    subheading: "Trusted Global Partnerships",
    description: "From rapid prototype sampling to scheduled container dispatches with full ISO 9001:2015 certified quality compliance.",
    image: "/assets/rqHhVpATeyTYpxfl04qmuD4tR4g.jpg",
    bgPosition: "center 35%"
  }
];

export default function HeroSlider({ onOpenContact }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const slide = slides[current];

  return (
    <div
      style={{
        padding: '10px 10px 0 10px',
        backgroundColor: '#ffffff',
        width: '100%',
        boxSizing: 'border-box'
      }}
    >
      <section
        style={{
          position: 'relative',
          width: '100%',
          minHeight: '840px',
          height: 'calc(100vh - 20px)',
          maxHeight: '940px',
          borderRadius: '24px',
          overflow: 'hidden',
          backgroundColor: '#121512',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          boxSizing: 'border-box'
        }}
        className="hero-banner-container"
      >
        {/* Background Slide Images with Crossfade and Subtle Zoom */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
              style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: `url(${slide.image})`,
                backgroundSize: 'cover',
                backgroundPosition: slide.bgPosition || 'center 35%'
              }}
            />
          </AnimatePresence>

          {/* Cinematic Dark Gradient & Vignette Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0.12) 35%, rgba(0, 0, 0, 0.4) 65%, rgba(0, 0, 0, 0.78) 100%)',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />
          <div
            style={{
              position: 'absolute',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.28)',
              pointerEvents: 'none',
              zIndex: 1
            }}
          />
        </div>

        {/* Decorative Grid SVG Element in Top-Left */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '508px',
            height: '444px',
            backgroundImage: 'url(/assets/OkdEvs21fzVxiP05uyxXSDl5g.svg)',
            backgroundSize: 'contain',
            backgroundRepeat: 'no-repeat',
            opacity: 0.72,
            pointerEvents: 'none',
            zIndex: 2
          }}
          className="hero-grid-decor"
        />

        {/* Main Content Area (Bottom Aligned, Two-Column Layout) */}
        <div
          style={{
            position: 'relative',
            zIndex: 4,
            width: '100%',
            maxWidth: '1380px',
            margin: '0 auto',
            padding: '0 clamp(20px, 4vw, 48px) clamp(50px, 7vw, 72px) clamp(20px, 4vw, 48px)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
            boxSizing: 'border-box'
          }}
          className="hero-content-row"
        >
          {/* Left Column: Eyebrow + Main Title */}
          <div
            style={{
              maxWidth: '680px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start'
            }}
            className="hero-left-col"
          >
            {/* Label / Eyebrow */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`badge-${slide.id}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(11px, 2.5vw, 13px)',
                  fontWeight: '700',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#ffcb66',
                  marginBottom: '14px',
                  textShadow: '0 2px 8px rgba(0, 0, 0, 0.4)'
                }}
              >
                {slide.badge}
              </motion.div>
            </AnimatePresence>

            {/* Giant Main Heading */}
            <AnimatePresence mode="wait">
              <motion.h1
                key={`title-${slide.id}`}
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.25, 1, 0.5, 1] }}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(2.3rem, 5.5vw, 5.2rem)',
                  fontWeight: '800',
                  lineHeight: 1.08,
                  letterSpacing: '-0.03em',
                  color: '#ffffff',
                  margin: 0,
                  whiteSpace: 'pre-line',
                  textShadow: '0 4px 24px rgba(0, 0, 0, 0.4)'
                }}
                className="hero-main-title"
              >
                {slide.title}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* Right Column: Subheading + Description Paragraph */}
          <div
            style={{
              maxWidth: '420px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              marginBottom: '8px'
            }}
            className="hero-right-col"
          >
            {/* Subheading */}
            <AnimatePresence mode="wait">
              <motion.h3
                key={`sub-${slide.id}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, delay: 0.12, ease: [0.25, 1, 0.5, 1] }}
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.25rem, 2.2vw, 2rem)',
                  fontWeight: '700',
                  lineHeight: 1.18,
                  letterSpacing: '-0.02em',
                  color: '#ffffff',
                  margin: '0 0 10px 0',
                  textShadow: '0 2px 12px rgba(0, 0, 0, 0.4)'
                }}
              >
                {slide.subheading}
              </motion.h3>
            </AnimatePresence>

            {/* Description */}
            <AnimatePresence mode="wait">
              <motion.p
                key={`desc-${slide.id}`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.45, delay: 0.18, ease: [0.25, 1, 0.5, 1] }}
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(0.92rem, 1.1vw, 1.05rem)',
                  fontWeight: '400',
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.85)',
                  margin: '0 0 20px 0',
                  textShadow: '0 2px 10px rgba(0, 0, 0, 0.4)'
                }}
              >
                {slide.description}
              </motion.p>
            </AnimatePresence>

            {/* Action CTA Button */}
            <button
              onClick={() => onOpenContact && onOpenContact('Hero Consultation')}
              className="btn-primary"
              style={{
                padding: '13px 26px',
                fontSize: '0.94rem'
              }}
            >
              <span>Explore Products</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* Slide Indicators / Pagination Dots */}
        <div
          style={{
            position: 'absolute',
            bottom: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            zIndex: 5
          }}
        >
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => setCurrent(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              style={{
                width: current === idx ? '28px' : '8px',
                height: '8px',
                borderRadius: '9999px',
                backgroundColor: current === idx ? '#ffcb66' : 'rgba(255, 255, 255, 0.35)',
                transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: 'pointer',
                border: 'none',
                padding: 0
              }}
            />
          ))}
        </div>
      </section>

      {/* Responsive Styles */}
      <style>{`
        @media (max-width: 991px) {
          .hero-banner-container {
            min-height: 640px !important;
            height: auto !important;
            padding-top: 90px !important;
          }
          .hero-content-row {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 28px !important;
            padding: 0 clamp(16px, 4vw, 28px) 50px clamp(16px, 4vw, 28px) !important;
          }
          .hero-grid-decor {
            width: 320px !important;
            height: 280px !important;
            opacity: 0.55 !important;
          }
          .hero-right-col {
            max-width: 100% !important;
          }
        }
        @media (max-width: 640px) {
          .hero-banner-container {
            min-height: 560px !important;
            border-radius: 16px !important;
            padding-top: 80px !important;
          }
          .hero-content-row {
            padding: 0 16px 44px 16px !important;
            gap: 22px !important;
          }
          .hero-grid-decor {
            width: 220px !important;
            height: 190px !important;
            opacity: 0.35 !important;
          }
        }
      `}</style>
    </div>
  );
}
