import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '../../data/testimonials';

export default function ClientReviews() {
  const scrollRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e) => {
    setIsDragging(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) * 1.5;
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = direction === 'left' ? -400 : 400;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section
      style={{
        position: 'relative',
        backgroundColor: '#ffffff',
        padding: '100px 0 110px',
        overflow: 'hidden'
      }}
    >
      {/* Background Graphic Grid Accent */}
      <div
        style={{
          position: 'absolute',
          top: '-10px',
          right: '0',
          width: '560px',
          height: '460px',
          backgroundImage: 'url(/assets/hoIFOpo4JgGoWAU7WdyYgNafDg.svg)',
          backgroundRepeat: 'no-repeat',
          backgroundPosition: 'top right',
          backgroundSize: 'contain',
          pointerEvents: 'none',
          opacity: 0.95,
          zIndex: 0
        }}
      />

      {/* Header Container */}
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div style={{ maxWidth: '680px' }}>
          {/* Badge */}
          <div
            style={{
              display: 'inline-block',
              padding: '6px 18px',
              backgroundColor: '#ffffff',
              borderRadius: '9999px',
              border: '1px solid rgba(0, 0, 0, 0.14)',
              fontSize: '0.88rem',
              fontWeight: 500,
              color: '#27272a',
              marginBottom: '16px'
            }}
          >
            Our Reviews
          </div>

          {/* Heading */}
          <h2
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(2.5rem, 5.2vw, 3.8rem)',
              fontWeight: 700,
              letterSpacing: '-0.025em',
              lineHeight: 1.15,
              color: '#121512',
              marginBottom: '18px'
            }}
          >
            Client’s Reviews
          </h2>

          {/* Rating Summary */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              marginBottom: '32px'
            }}
          >
            <div
              style={{
                fontSize: '1.95rem',
                fontWeight: 800,
                color: '#121512',
                lineHeight: 1
              }}
            >
              4.9/5
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
              <div style={{ display: 'flex', gap: '3px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={17}
                    fill="#EB5757"
                    color="#EB5757"
                    strokeWidth={0}
                  />
                ))}
              </div>
              <span
                style={{
                  fontSize: '0.82rem',
                  color: '#71717a',
                  fontWeight: 400
                }}
              >
                Based on 24 reviews
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Tilted Cards Row (Carousel Track) */}
      <div
        ref={scrollRef}
        onMouseDown={handleMouseDown}
        onMouseLeave={handleMouseLeave}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        style={{
          display: 'flex',
          gap: '20px',
          overflowX: 'auto',
          scrollSnapType: isDragging ? 'none' : 'x proximity',
          paddingTop: '36px',
          paddingBottom: '48px',
          paddingLeft: 'max(24px, calc((100vw - var(--container-max)) / 2 + 24px))',
          paddingRight: 'max(24px, calc((100vw - var(--container-max)) / 2 + 24px))',
          cursor: isDragging ? 'grabbing' : 'grab',
          userSelect: 'none',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          position: 'relative',
          zIndex: 2
        }}
        className="hide-scrollbar"
      >
        {testimonials.map((review, idx) => (
          <motion.div
            key={review.id}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.07 }}
            whileHover={{
              y: -8,
              rotate: 0,
              scale: 1.02,
              boxShadow: '0 24px 50px rgba(0, 0, 0, 0.18)'
            }}
            style={{
              flex: '0 0 auto',
              width: 'clamp(320px, 28vw, 385px)',
              minHeight: '390px',
              backgroundColor: review.bgColor,
              color: review.textColor,
              borderRadius: '24px',
              padding: '40px 34px 34px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transform: `rotate(${review.rotation}deg)`,
              transformOrigin: 'center center',
              transition: 'transform 0.35s cubic-bezier(0.2, 0, 0.2, 1), box-shadow 0.35s ease',
              boxShadow: '0 12px 36px rgba(0, 0, 0, 0.08)',
              scrollSnapAlign: 'start',
              position: 'relative'
            }}
          >
            {/* Quote Content */}
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(1.12rem, 1.35vw, 1.25rem)',
                fontWeight: 500,
                lineHeight: 1.55,
                color: review.textColor,
                marginBottom: '32px'
              }}
            >
              "{review.content}"
            </p>

            {/* Bottom Author Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                gap: '16px'
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.86rem',
                    fontWeight: 500,
                    color: review.roleColor,
                    marginBottom: '4px'
                  }}
                >
                  {review.role}
                </div>
                <div
                  style={{
                    fontSize: '0.96rem',
                    fontWeight: 700,
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    color: review.nameColor
                  }}
                >
                  — {review.name}
                </div>
              </div>

              <img
                src={review.avatar}
                alt={review.name}
                draggable={false}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  boxShadow: '0 3px 10px rgba(0, 0, 0, 0.15)',
                  flexShrink: 0
                }}
              />
            </div>
          </motion.div>
        ))}
      </div>

      {/* Navigation Controls */}
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: '12px',
            marginTop: '12px'
          }}
        >
          <button
            onClick={() => scroll('left')}
            className="btn-circle"
            aria-label="Scroll left"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              border: '1px solid rgba(0, 0, 0, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#121512',
              transition: 'all 0.2s ease',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
            }}
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={() => scroll('right')}
            className="btn-circle"
            aria-label="Scroll right"
            style={{
              width: '44px',
              height: '44px',
              borderRadius: '50%',
              backgroundColor: '#ffffff',
              border: '1px solid rgba(0, 0, 0, 0.12)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: '#121512',
              transition: 'all 0.2s ease',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)'
            }}
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </section>
  );
}
