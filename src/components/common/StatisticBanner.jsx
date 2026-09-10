import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  {
    value: '7,000+',
    label: 'Sq. Metre Facility'
  },
  {
    value: '50+',
    label: 'Advanced Machines'
  },
  {
    value: '5+',
    label: 'Years Export Experience'
  },
  {
    value: '4+',
    label: 'Key Global Markets (USA, DE, UK, AU)'
  }
];

export default function StatisticBanner() {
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
          {/* Background Image */}
          <img
            src="/assets/f3dz4BqlpN93sqOVI8ea1cnJO2U.jpg"
            alt="Vicron Overseas Production Capacity"
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: '64.7% 0.9%',
              zIndex: 0
            }}
          />

          {/* Dark Contrast Gradient Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background:
                'linear-gradient(180deg, rgba(0, 0, 0, 0.42) 0%, rgba(0, 0, 0, 0.2) 45%, rgba(0, 0, 0, 0.7) 100%)',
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
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              style={{
                fontSize: 'clamp(2.3rem, 5.2vw, 4.2rem)',
                fontWeight: 800,
                lineHeight: 1.08,
                color: '#ffffff',
                fontFamily: 'var(--font-heading)',
                letterSpacing: '-0.025em',
                margin: 0,
                textShadow: '0 2px 18px rgba(0, 0, 0, 0.35)'
              }}
            >
              Delivering Reliable<br />
              Equestrian Gear<br />
              Across The Globe
            </motion.h2>
          </div>

          {/* Bottom Stats Row */}
          <div
            style={{
              position: 'relative',
              zIndex: 3,
              marginTop: 'clamp(40px, 6vw, 64px)'
            }}
          >
            <div
              className="statistic-items-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 'clamp(16px, 2.5vw, 32px)',
                alignItems: 'flex-start'
              }}
            >
              {stats.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.1 * index, ease: [0.16, 1, 0.3, 1] }}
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
                </motion.div>
              ))}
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
