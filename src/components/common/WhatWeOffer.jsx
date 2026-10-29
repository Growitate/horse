import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const offerItems = [
  {
    id: 'horse-rugs-line',
    title: 'Horse Rugs & Blankets',
    description: '600D to 1680D waterproof ripstop turnouts, Swedish combo models, and diamond-quilted stable blankets.',
    image: '/assets/VOTR-20261.jpg',
    fallbackImage: '/assets/VOTR#20261.JPG',
    objectPosition: 'center 15%',
    link: '/our-equipments'
  },
  {
    id: 'equestrian-bags-line',
    title: 'Equestrian Bags & Luggage',
    description: 'Heavy 16 Ozs canvas bridle bags, hardtop grooming totes, and partitioned tall boot & helmet carriers.',
    image: '/assets/VOBB-6001.png',
    fallbackImage: '/assets/VOBB#6001.png',
    objectPosition: 'center center',
    link: '/our-equipments'
  },
  {
    id: 'halters-saddle-pads-line',
    title: 'Halters & Saddle Pads',
    description: 'Anti-chafe neoprene/raccine padded halters with coated hardware and luxury satin/velvet saddle pads.',
    image: '/assets/VOSP-5003.png',
    fallbackImage: '/assets/VOSP#5003.png',
    objectPosition: 'center 30%',
    link: '/our-equipments'
  }
];

export default function WhatWeOffer({ onOpenContact }) {
  return (
    <section
      style={{
        backgroundColor: '#ffffff',
        padding: '100px 0 110px',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      {/* Decorative Grid SVGs with curving accent paths */}
      <div
        style={{
          position: 'absolute',
          top: '20px',
          left: '-40px',
          width: '380px',
          maxWidth: '45vw',
          pointerEvents: 'none',
          zIndex: 0,
          opacity: 0.9,
          transform: 'scaleX(-1)'
        }}
      >
        <img
          src="/assets/hoIFOpo4JgGoWAU7WdyYgNafDg.svg"
          alt=""
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </div>

      <div
        style={{
          position: 'absolute',
          top: '20px',
          right: '-40px',
          width: '380px',
          maxWidth: '45vw',
          pointerEvents: 'none',
          zIndex: 0,
          opacity: 0.9
        }}
      >
        <img
          src="/assets/hoIFOpo4JgGoWAU7WdyYgNafDg.svg"
          alt=""
          style={{ width: '100%', height: 'auto', display: 'block' }}
        />
      </div>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        {/* CENTERED HEADER */}
        <div style={{ textAlign: 'center', marginBottom: '56px' }}>
          {/* Pill Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '7px 20px',
              borderRadius: '9999px',
              backgroundColor: '#ffffff',
              border: '1px solid rgba(0, 0, 0, 0.08)',
              fontSize: '0.88rem',
              fontWeight: '600',
              color: '#1a1a1a',
              marginBottom: '20px',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.03)'
            }}
          >
            <span>What We Manufacture</span>
          </div>

          {/* Heading */}
          <h2
            style={{
              fontSize: 'clamp(2.4rem, 4.4vw, 3.6rem)',
              fontWeight: '800',
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              color: '#111111',
              maxWidth: '840px',
              margin: '0 auto 16px'
            }}
          >
            Engineered For Comfort,
            <br />
            Performance & Longevity
          </h2>

          {/* Description */}
          <p
            style={{
              color: '#575758',
              fontSize: '1.02rem',
              lineHeight: 1.6,
              maxWidth: '620px',
              margin: '0 auto 24px'
            }}
          >
            From raw fabric cutting to precision multi-needle stitching, we create durable equestrian products tailored for global brands and rigorous daily barn use.
          </p>

          {/* Centered Action Link */}
          <div>
            <button
              onClick={() => onOpenContact && onOpenContact('Product Lines Inquiry')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                color: '#111111',
                fontSize: '0.96rem',
                fontWeight: '700',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                transition: 'gap 0.2s ease, color 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.gap = '10px';
                e.currentTarget.style.color = '#c59223';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.gap = '6px';
                e.currentTarget.style.color = '#111111';
              }}
            >
              <span>Explore Full Wholesale Catalog</span>
              <ArrowUpRight size={16} />
            </button>
          </div>
        </div>

        {/* 3 CARDS GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
            gap: 'clamp(20px, 3vw, 28px)'
          }}
          className="what-we-offer-grid"
        >
          {offerItems.map((item) => (
            <div
              key={item.id}
              onClick={() => onOpenContact && onOpenContact(item.title)}
              className="offer-card"
              style={{
                display: 'block',
                position: 'relative',
                height: 'clamp(380px, 48vw, 460px)',
                borderRadius: '24px',
                overflow: 'hidden',
                textDecoration: 'none',
                backgroundColor: '#1b1b1b',
                boxShadow: '0 16px 36px rgba(0, 0, 0, 0.08)',
                cursor: 'pointer'
              }}
            >
              {/* Background Image with Zoom on Hover */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  overflow: 'hidden'
                }}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  onError={(e) => {
                    if (item.fallbackImage && e.target.src !== item.fallbackImage) {
                      e.target.src = item.fallbackImage;
                    }
                  }}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: item.objectPosition || 'center',
                    transition: 'transform 0.65s cubic-bezier(0.16, 1, 0.3, 1)'
                  }}
                  className="card-image-zoom"
                />
              </div>

              {/* Top Right Circle Arrow Button */}
              <div
                style={{
                  position: 'absolute',
                  top: '18px',
                  right: '18px',
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255, 255, 255, 0.88)',
                  backdropFilter: 'blur(8px)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  zIndex: 5,
                  boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)',
                  transition: 'all 0.25s ease'
                }}
                className="card-arrow-btn"
              >
                <ArrowUpRight size={18} color="#111111" />
              </div>

              {/* Bottom Dark Glass/Gradient Content Overlay */}
              <div
                style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  zIndex: 4,
                  padding: 'clamp(28px, 4vw, 44px) clamp(20px, 3vw, 28px) clamp(20px, 3vw, 26px)',
                  background:
                    'linear-gradient(180deg, rgba(0, 0, 0, 0) 0%, rgba(18, 21, 18, 0.6) 40%, rgba(18, 21, 18, 0.94) 100%)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'flex-end'
                }}
              >
                <h3
                  style={{
                    fontSize: 'clamp(1.2rem, 2vw, 1.45rem)',
                    fontWeight: '800',
                    color: '#ffffff',
                    marginBottom: '8px',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.25
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    color: 'rgba(255, 255, 255, 0.84)',
                    fontSize: 'clamp(0.85rem, 1.1vw, 0.9rem)',
                    lineHeight: 1.48,
                    maxWidth: '96%'
                  }}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hover effect styles */}
      <style>{`
        .offer-card:hover .card-image-zoom {
          transform: scale(1.06);
        }
        .offer-card:hover .card-arrow-btn {
          background-color: #ffffff;
          transform: scale(1.08) rotate(5deg);
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.18);
        }
      `}</style>
    </section>
  );
}
