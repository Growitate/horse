import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

export function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        return (
          <div
            key={index}
            style={{
              backgroundColor: isOpen ? '#ffffff' : 'var(--bg-secondary)',
              border: isOpen ? '1px solid var(--border-gold)' : '1px solid var(--border-subtle)',
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: isOpen ? '0 8px 24px rgba(0,0,0,0.06)' : 'none',
              transition: 'all 0.3s ease'
            }}
          >
            <button
              onClick={() => setOpenIndex(isOpen ? -1 : index)}
              style={{
                width: '100%',
                padding: '24px 28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '16px',
                textAlign: 'left',
                color: 'var(--text-main)',
                fontSize: '1.1rem',
                fontWeight: '600',
                cursor: 'pointer',
                fontFamily: 'var(--font-heading)'
              }}
            >
              <span>{item.question}</span>
              <div
                style={{
                  width: '36px',
                  height: '36px',
                  borderRadius: '50%',
                  backgroundColor: isOpen ? 'var(--accent-gold)' : 'rgba(0, 0, 0, 0.05)',
                  color: isOpen ? '#ffffff' : 'var(--text-main)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  transition: 'all 0.25s ease'
                }}
              >
                {isOpen ? <Minus size={18} /> : <Plus size={18} />}
              </div>
            </button>

            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div
                    style={{
                      padding: '0 28px 26px',
                      color: 'var(--text-muted)',
                      fontSize: '0.96rem',
                      lineHeight: 1.7
                    }}
                  >
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  description,
  align = 'center',
  maxWidth = '720px'
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : 'flex-start',
        textAlign: align,
        maxWidth,
        margin: align === 'center' ? '0 auto 56px' : '0 0 48px'
      }}
    >
      {badge && (
        <div className="badge" style={{ marginBottom: '16px' }}>
          <span className="badge-dot" />
          <span>{badge}</span>
        </div>
      )}
      {title && (
        <h2
          style={{
            fontSize: 'clamp(2rem, 4.5vw, 3.2rem)',
            color: 'var(--text-main)',
            lineHeight: 1.15,
            marginBottom: '16px'
          }}
        >
          {title}
        </h2>
      )}
      {subtitle && (
        <h3
          style={{
            fontSize: '1.25rem',
            color: 'var(--accent-gold)',
            fontWeight: '600',
            marginBottom: '12px'
          }}
        >
          {subtitle}
        </h3>
      )}
      {description && (
        <p
          style={{
            color: 'var(--text-muted)',
            fontSize: '1.05rem',
            lineHeight: 1.65
          }}
        >
          {description}
        </p>
      )}
    </div>
  );
}
