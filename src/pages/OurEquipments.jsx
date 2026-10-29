import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, ShieldCheck, Sparkles, Check, Phone, Mail } from 'lucide-react';
import { equipments, equipmentStandards } from '../data/equipments';
import { siteConfig } from '../data/siteData';

const categories = [
  'All',
  'Horse Rugs & Blankets',
  'Equestrian Bags',
  'Halters & Lead Ropes',
  'Saddle Pads',
  'Horse Boots & Bandages',
  'Bridles'
];

const SunburstIcon = ({ color = 'currentColor', size = 28, className = '' }) => (
  <svg
    width={size}
    height={Math.round(size * 1.185)}
    viewBox="0 0 70 83"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ flexShrink: 0 }}
  >
    <path
      fill={color}
      d="M38.143 1.217C46.175-1.2 58.086 11.727 64.97 30.463l.322.89c6.643 18.696 5.703 36.011-2.203 38.917l-.38.127c-1.68.505-3.53.338-5.468-.412-1.067 1.964-2.49 3.35-4.27 4.003l-.38.127c-1.802.542-3.798.31-5.89-.585-1.087 2.18-2.581 3.71-4.48 4.407l-.38.127c-1.68.505-3.53.338-5.468-.412-1.066 1.965-2.49 3.349-4.27 4.002l-.38.128c-7.904 2.377-19.566-10.104-26.495-28.36l-.332-.887c-6.993-19.033-6.15-36.856 1.882-39.807l.38-.127c1.679-.505 3.527-.337 5.465.413 1.067-1.965 2.494-3.35 4.273-4.003l.38-.127c1.8-.542 3.796-.31 5.887.583 1.087-2.18 2.584-3.707 4.483-4.405l.379-.127c1.68-.505 3.529-.338 5.467.412 1.066-1.966 2.492-3.35 4.272-4.004zm10.67 62.43c-.13 3.518-.7 6.573-1.698 8.974 2.068.88 3.922 1.012 5.511.429 1.472-.541 2.718-1.698 3.694-3.462-2.438-1.157-4.993-3.192-7.507-5.94ZM38.108 2.282c-1.471.54-2.72 1.697-3.695 3.462 7.115 3.375 15.221 14.237 20.44 28.437l.321.891c4.93 13.873 5.682 26.985 2.512 34.014 1.886.713 3.586.786 5.058.245 1.685-.62 3.077-2.045 4.103-4.269 1.028-2.228 1.652-5.19 1.818-8.712.333-7.04-1.172-16.12-4.634-25.542S55.838 13.492 51.026 8.341c-2.407-2.576-4.8-4.43-7.027-5.462-2.221-1.03-4.205-1.216-5.89-.597ZM7.123 13.667c-1.685.619-3.078 2.045-4.104 4.269-1.027 2.228-1.65 5.19-1.817 8.712-.333 7.04 1.171 16.12 4.633 25.542s8.194 17.316 13.006 22.466c2.407 2.577 4.8 4.43 7.026 5.463 2.221 1.03 4.206 1.216 5.891.597 1.472-.54 2.719-1.697 3.695-3.461-6.967-3.305-14.883-13.786-20.108-27.55l-.33-.887c-5.218-14.2-6.073-27.726-2.836-34.905-1.886-.713-3.584-.787-5.056-.246m31.572 53.699c-.137 3.722-.767 6.927-1.877 9.387 1.887.713 3.587.786 5.058.245 1.589-.583 2.915-1.884 3.92-3.892-2.314-1.185-4.725-3.144-7.101-5.74M33.966 6.638c-1.004 2.219-1.615 5.149-1.779 8.625q-.035.723-.042 1.473c4.475 5.241 8.76 12.69 11.957 21.394l.322.89c2.981 8.39 4.433 16.5 4.416 23.156q.492.567.986 1.096c2.377 2.543 4.739 4.38 6.94 5.421 1.005-2.218 1.617-5.148 1.782-8.625.332-7.04-1.173-16.12-4.635-25.542S45.72 17.21 40.908 12.06c-2.376-2.544-4.74-4.381-6.942-5.422M13.1 14.305c-1.005 2.219-1.615 5.149-1.78 8.625-.332 7.041 1.172 16.12 4.634 25.543s8.194 17.316 13.006 22.466c2.376 2.543 4.738 4.38 6.94 5.421 1.005-2.218 1.617-5.148 1.78-8.625q.035-.722.042-1.47C33.4 61.203 29.256 54.08 26.096 45.756l-.33-.887c-3.2-8.705-4.759-17.157-4.74-24.049a41 41 0 0 0-.984-1.094c-2.377-2.543-4.74-4.38-6.942-5.42Zm10.556-3.5c-.89 2.158-1.432 4.93-1.586 8.177q-.033.72-.042 1.47c4.475 5.241 8.759 12.691 11.957 21.396l.322.89c2.981 8.39 4.434 16.5 4.417 23.157q.492.566.986 1.095c2.219 2.375 4.426 4.134 6.501 5.204.89-2.159 1.434-4.93 1.588-8.177q.033-.72.041-1.47c-4.322-5.062-8.466-12.185-11.626-20.509l-.331-.887c-3.199-8.705-4.758-17.157-4.74-24.048a41 41 0 0 0-.983-1.094c-2.22-2.376-4.428-4.135-6.504-5.205Zm8.5 7.508c.156 6.521 1.685 14.38 4.665 22.493s6.904 15.09 11.008 20.161c-.156-6.522-1.684-14.38-4.664-22.492-2.981-8.113-6.904-15.091-11.008-20.162ZM22.039 22.03c.155 6.522 1.684 14.381 4.665 22.494s6.903 15.09 11.007 20.16c-.156-6.521-1.684-14.38-4.664-22.491C30.065 34.08 26.142 27.1 22.038 22.03ZM17.24 9.95c-1.472.54-2.721 1.695-3.697 3.46 2.439 1.157 4.995 3.192 7.51 5.94.13-3.516.697-6.572 1.695-8.973-2.067-.88-3.92-1.011-5.508-.428ZM27.991 6c-1.588.584-2.917 1.883-3.923 3.892 2.316 1.184 4.727 3.145 7.103 5.741.138-3.722.766-6.927 1.876-9.387C31.16 5.532 29.462 5.46 27.99 6Z"
  />
</svg>
);

export default function OurEquipments({ onOpenContact }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryQuery = searchParams.get('category');

  const normalizeCategory = (cat) => {
    if (!cat) return 'All';
    const decoded = decodeURIComponent(cat).trim();
    const lower = decoded.toLowerCase();
    if (lower === 'rugs' || lower === 'horse rugs & blankets' || lower === 'horse rugs' || lower === 'all rugs') {
      return 'Horse Rugs & Blankets';
    }
    if (lower === 'equestrian bags' || lower === 'bags') {
      return 'Equestrian Bags';
    }
    if (lower === 'halters' || lower === 'halters & lead ropes' || lower === 'lead ropes') {
      return 'Halters & Lead Ropes';
    }
    if (lower === 'saddle pads') {
      return 'Saddle Pads';
    }
    if (lower === 'horse boots' || lower === 'horse boots & bandages' || lower === 'horse boots and bandages' || lower === 'boots' || lower === 'bandages') {
      return 'Horse Boots & Bandages';
    }
    if (lower === 'bridles' || lower === 'bridle') {
      return 'Bridles';
    }
    return categories.includes(decoded) ? decoded : 'All';
  };

  const [activeCategory, setActiveCategory] = useState(() => normalizeCategory(categoryQuery));

  useEffect(() => {
    const normalized = normalizeCategory(categoryQuery);
    setActiveCategory(normalized);

    if (categoryQuery) {
      const grid = document.getElementById('equipment-grid');
      if (grid) {
        grid.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }, [categoryQuery]);

  const handleCategorySelect = (cat) => {
    setActiveCategory(cat);
    if (cat === 'All') {
      const nextParams = new URLSearchParams(searchParams);
      nextParams.delete('category');
      nextParams.delete('subcategory');
      setSearchParams(nextParams, { replace: true });
    } else {
      const nextParams = new URLSearchParams();
      nextParams.set('category', cat);
      setSearchParams(nextParams, { replace: true });
    }
  };

  const filteredEquipments = equipments.filter((item) => {
    if (activeCategory === 'All') return true;
    if (activeCategory === 'Horse Rugs & Blankets') {
      return item.category === 'Horse Rugs & Blankets' || item.category === 'Rugs';
    }
    if (activeCategory === 'Halters & Lead Ropes') {
      return item.category === 'Halters & Lead Ropes' || item.category === 'Halters';
    }
    if (activeCategory === 'Horse Boots & Bandages') {
      return item.category === 'Horse Boots & Bandages' || item.category === 'Horse Boots';
    }
    return item.category === activeCategory;
  });

  return (
    <div style={{ paddingTop: '100px', backgroundColor: '#ffffff', minHeight: '100vh' }}>
      {/* 1. HERO HEADER */}
      <section
        style={{
          position: 'relative',
          padding: '80px 24px 70px',
          textAlign: 'center',
          overflow: 'hidden',
          backgroundColor: '#ffffff'
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/assets/0waKbqeE9ncT9BRDL7gvN6916L8.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center 35%',
            opacity: 0.12,
            zIndex: 0
          }}
        />
        <div className="hero-overlay" />

        <div className="container" style={{ position: 'relative', zIndex: 2, maxWidth: '880px' }}>
          {/* Pill Badge */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '6px 18px',
              borderRadius: '9999px',
              border: '1px solid rgba(0, 0, 0, 0.12)',
              backgroundColor: 'rgba(0, 0, 0, 0.02)',
              marginBottom: '18px'
            }}
          >
            <span
              style={{
                fontSize: '0.88rem',
                fontWeight: 500,
                color: '#2e332c',
                letterSpacing: '0.01em'
              }}
            >
              Vicron Overseas • ISO 9001:2015 Certified
            </span>
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.4rem, 5.5vw, 4.2rem)',
              marginBottom: '20px',
              color: 'var(--text-main)',
              lineHeight: 1.12,
              letterSpacing: '-0.02em'
            }}
          >
            Our World-Class Products & Manufacturing Catalog
          </h1>
          <p
            style={{
              fontSize: '1.12rem',
              color: 'var(--text-muted)',
              lineHeight: 1.65,
              maxWidth: '740px',
              margin: '0 auto 36px'
            }}
          >
            Explore our comprehensive range of high-performance horse rugs, equestrian bags, ergonomic halters, luxury saddle pads, and horse protective gear manufactured at our 7,000+ sq. metre Kanpur facility.
          </p>

          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <button onClick={() => onOpenContact('Product Catalog Inquiry')} className="btn-primary">
              <span>Request Wholesale Quote</span>
              <ArrowUpRight size={16} />
            </button>
            <a href="#equipment-grid" className="btn-secondary" style={{ backgroundColor: '#ffffff' }}>
              <span>Browse Categories</span>
            </a>
          </div>
        </div>
      </section>

      {/* 2. CATEGORY TABS & EQUIPMENT SHOWCASE */}
      <section id="equipment-grid" className="section-padding" style={{ backgroundColor: '#ffffff', paddingTop: '40px' }}>
        <div className="container">
          {/* Category Filter Pills */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              marginBottom: '44px',
              padding: '0 4px'
            }}
            className="category-filter-pills"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => handleCategorySelect(cat)}
                style={{
                  padding: '8px 18px',
                  borderRadius: '9999px',
                  fontSize: 'clamp(0.82rem, 1.2vw, 0.90rem)',
                  fontWeight: activeCategory === cat ? '700' : '500',
                  color: activeCategory === cat ? '#ffffff' : '#4a524a',
                  backgroundColor: activeCategory === cat ? '#181e18' : '#f0eee8',
                  border: '1px solid',
                  borderColor: activeCategory === cat ? '#181e18' : 'rgba(0,0,0,0.06)',
                  cursor: 'pointer',
                  transition: 'all 0.25s ease',
                  whiteSpace: 'nowrap'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Equipment Grid or Empty State */}
          {filteredEquipments.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                textAlign: 'center',
                padding: '80px 24px',
                backgroundColor: '#faf9f6',
                borderRadius: '24px',
                border: '1px dashed rgba(0, 0, 0, 0.15)',
                maxWidth: '620px',
                margin: '20px auto 40px'
              }}
            >
              <div
                style={{
                  width: '64px',
                  height: '64px',
                  borderRadius: '50%',
                  backgroundColor: 'rgba(197, 146, 35, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 20px',
                  color: 'var(--accent-gold)'
                }}
              >
                <SunburstIcon color="var(--accent-gold)" size={32} />
              </div>
              <h3 style={{ fontSize: '1.4rem', color: 'var(--text-main)', marginBottom: '8px' }}>
                No Products Available
              </h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>
                Our product collection for {activeCategory} is currently in preparation. Please reach out to our team directly for custom OEM manufacturing, specifications, and catalogs.
              </p>
              <button
                onClick={() => onOpenContact(`Custom Inquiry: ${activeCategory}`)}
                className="btn-primary"
                style={{ padding: '12px 28px', margin: '0 auto' }}
              >
                <span>Inquire for Custom Manufacturing</span>
                <ArrowUpRight size={16} />
              </button>
            </motion.div>
          ) : (
            <motion.div
              layout
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 300px), 1fr))',
                gap: 'clamp(20px, 3vw, 30px)'
              }}
            >
              <AnimatePresence>
                {filteredEquipments.map((item) => (
                <motion.div
                  layout
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35 }}
                  style={{
                    backgroundColor: '#f9f8f5',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    border: '1px solid rgba(0, 0, 0, 0.07)',
                    display: 'flex',
                    flexDirection: 'column',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                  }}
                  className="card-hover-effect"
                >
                  {/* Equipment Photo or Header Badge */}
                  {item.image ? (
                    <div
                      style={{
                        position: 'relative',
                        height: '260px',
                        overflow: 'hidden',
                        backgroundColor: item.category === 'Bridles' ? '#f5f4f0' : 'transparent'
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        decoding="async"
                        onError={(e) => {
                          if (item.fallbackImage && !e.currentTarget.dataset.fallbackTried) {
                            e.currentTarget.dataset.fallbackTried = 'true';
                            e.currentTarget.src = item.fallbackImage;
                          }
                        }}
                        style={{
                          width: '100%',
                          height: '100%',
                          objectFit: item.category === 'Bridles' ? 'contain' : 'cover',
                          objectPosition: 'center',
                          padding: item.category === 'Bridles' ? '6px' : '0',
                          transition: 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)'
                        }}
                        className="equipment-img"
                      />
                      <div
                        style={{
                          position: 'absolute',
                          top: '16px',
                          left: '16px',
                          backgroundColor: 'rgba(24, 28, 24, 0.82)',
                          backdropFilter: 'blur(10px)',
                          color: '#ffffff',
                          padding: '5px 12px',
                          borderRadius: '9999px',
                          fontSize: '0.80rem',
                          fontWeight: '600',
                          letterSpacing: '0.02em'
                        }}
                      >
                        {item.badge}
                      </div>

                      <div
                        style={{
                          position: 'absolute',
                          top: '16px',
                          right: '16px',
                          zIndex: 2
                        }}
                      >
                        <img
                          src="/assets/vicron-logo-white-bold.png"
                          alt="Vicron Logo"
                          style={{
                            width: '28px',
                            height: '28px',
                            objectFit: 'contain',
                            filter: 'drop-shadow(0 2px 6px rgba(0, 0, 0, 0.7))'
                          }}
                        />
                      </div>
                    </div>
                  ) : (
                    <div
                      style={{
                        position: 'relative',
                        padding: '18px 24px',
                        background: 'linear-gradient(135deg, #18201a 0%, #263328 100%)',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center'
                      }}
                    >
                      <div
                        style={{
                          backgroundColor: 'rgba(255, 255, 255, 0.12)',
                          backdropFilter: 'blur(10px)',
                          color: '#ffffff',
                          padding: '5px 12px',
                          borderRadius: '9999px',
                          fontSize: '0.80rem',
                          fontWeight: '600',
                          letterSpacing: '0.02em'
                        }}
                      >
                        {item.badge}
                      </div>
                      <img
                        src="/assets/vicron-logo-white-bold.png"
                        alt="Vicron Logo"
                        style={{
                          width: '24px',
                          height: '24px',
                          objectFit: 'contain',
                          opacity: 0.85
                        }}
                      />
                    </div>
                  )}

                  {/* Content */}
                  <div style={{ padding: '28px 24px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span
                          style={{
                            fontSize: '0.80rem',
                            fontWeight: '700',
                            color: 'var(--accent-gold)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.06em'
                          }}
                        >
                          {(item.category === 'Rugs' || item.category === 'Horse Rugs & Blankets') && item.subcategory
                            ? `Rugs • ${item.subcategory}`
                            : item.category}
                        </span>
                      </div>

                      <h3
                        style={{
                          fontSize: '1.3rem',
                          color: 'var(--text-main)',
                          marginBottom: '12px',
                          lineHeight: 1.25
                        }}
                      >
                        {item.name}
                      </h3>
                      <p
                        style={{
                          color: 'var(--text-muted)',
                          fontSize: '0.90rem',
                          lineHeight: 1.6,
                          marginBottom: '20px'
                        }}
                      >
                        {item.description}
                      </p>

                      {/* Features List */}
                      <div style={{ marginBottom: '22px' }}>
                        <h4
                          style={{
                            fontSize: '0.84rem',
                            fontWeight: '700',
                            color: 'var(--text-main)',
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            marginBottom: '10px'
                          }}
                        >
                          Key Highlights
                        </h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                          {item.features.map((feat, i) => (
                            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                              <Check size={15} color="var(--accent-gold)" style={{ flexShrink: 0 }} />
                              <span style={{ fontSize: '0.86rem', color: '#444d44' }}>{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Technical Specs Box */}
                      {item.specs && (
                        <div
                          style={{
                            backgroundColor: '#eae7df',
                            borderRadius: '16px',
                            padding: '16px',
                            marginBottom: '24px',
                            fontSize: '0.84rem',
                            color: '#555e55',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '6px'
                          }}
                        >
                          {Object.entries(item.specs).map(([key, value]) => (
                            <div key={key} style={{ display: 'flex', justifyContent: 'space-between', gap: '8px' }}>
                              <span style={{ textTransform: 'capitalize', fontWeight: '600', color: '#2e352e' }}>
                                {key.replace(/([A-Z])/g, ' $1')}:
                              </span>
                              <span style={{ textAlign: 'right' }}>{value}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Card CTA */}
                    <div>
                      <button
                        onClick={() => onOpenContact(`Product Inquiry: ${item.name} (${item.code || item.id})`)}
                        className="btn-primary"
                        style={{ width: '100%', justifyContent: 'center' }}
                      >
                        <span>Inquire Now</span>
                        <ArrowUpRight size={16} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
        </div>
      </section>

      {/* 3. SAFETY & QUALITY CONTROL STANDARDS */}
      <section
        className="section-padding"
        style={{
          backgroundColor: '#f8f7f4',
          borderTop: '1px solid rgba(0, 0, 0, 0.06)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.06)'
        }}
      >
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '680px', margin: '0 auto 54px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                padding: '6px 18px',
                borderRadius: '9999px',
                border: '1px solid rgba(0, 0, 0, 0.12)',
                backgroundColor: '#ffffff',
                marginBottom: '16px'
              }}
            >
              <span style={{ fontSize: '0.88rem', fontWeight: 500, color: '#2e332c' }}>
                Uncompromising Quality
              </span>
            </div>
            <h2 style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.2rem)', color: 'var(--text-main)', marginBottom: '14px' }}>
              Manufacturing & Quality Control Standards
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1rem', lineHeight: 1.65 }}>
              We uphold the most rigorous testing, material durability audits, and ISO 9001:2015 protocols across our 7,000+ sq. metre Kanpur manufacturing plant.
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '20px'
            }}
          >
            {equipmentStandards.map((std, i) => (
              <div
                key={i}
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: '20px',
                  padding: '32px 26px',
                  border: '1px solid rgba(0, 0, 0, 0.06)',
                  boxShadow: '0 4px 16px rgba(0, 0, 0, 0.02)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px'
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div
                    style={{
                      width: '42px',
                      height: '42px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(197, 146, 35, 0.12)',
                      color: 'var(--accent-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <ShieldCheck size={22} />
                  </div>
                  <SunburstIcon color="#889088" size={24} />
                </div>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-main)', marginTop: '6px' }}>{std.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.90rem', lineHeight: 1.6 }}>{std.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. PRE-FOOTER CONTACT BANNER */}
      <section
        style={{
          padding: 'clamp(40px, 6vw, 70px) 0',
          backgroundColor: '#ffffff'
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '28px',
              backgroundColor: '#eae7df',
              borderRadius: '28px',
              padding: 'clamp(28px, 4vw, 48px) clamp(20px, 3.5vw, 40px)',
              border: '1px solid rgba(0, 0, 0, 0.05)'
            }}
          >
            <div style={{ maxWidth: '620px' }}>
              <h2 style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: 'var(--text-main)', marginBottom: '8px', lineHeight: 1.2 }}>
                Looking For Custom OEM Gear or Bulk Export?
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.92rem, 1.1vw, 1rem)', maxWidth: '580px', lineHeight: 1.6 }}>
                Contact our export and sampling team in Kanpur, India today to discuss tech packs, prototype sampling, or container dispatches.
              </p>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div
                  style={{
                    width: '42px',
                    height: '42px',
                    borderRadius: '50%',
                    backgroundColor: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--accent-gold)',
                    flexShrink: 0
                  }}
                >
                  <Phone size={18} />
                </div>
                <div>
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Call Export Desk:</span>
                  <a href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`} style={{ fontSize: '0.98rem', fontWeight: '700', color: 'var(--text-main)' }}>
                    {siteConfig.phone}
                  </a>
                </div>
              </div>

              <button onClick={() => onOpenContact('Wholesale & Export Inquiry')} className="btn-primary" style={{ padding: '13px 24px' }}>
                <span>Inquire Wholesale</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
