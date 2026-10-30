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
  const [items, setItems] = useState(equipments);

  useEffect(() => {
    fetch(`/data/products.json?v=${Date.now()}`)
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load products');
        return res.json();
      })
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      })
      .catch((err) => {
        console.error('Using local fallback equipment catalog:', err);
      });
  }, []);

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

  const filteredEquipments = items.filter((item) => {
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
                <img
                  src="/assets/vicron-logo-gold.png"
                  alt="Vicron Logo"
                  style={{ width: '32px', height: '32px', objectFit: 'contain' }}
                />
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
                  <img
                    src="/assets/vicron-logo-black.png"
                    alt="Vicron Logo"
                    style={{ width: '24px', height: '24px', objectFit: 'contain', opacity: 0.55 }}
                  />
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
