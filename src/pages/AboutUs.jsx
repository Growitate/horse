import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SectionHeader } from '../components/common/Accordion';
import { StaffCard } from '../components/common/Cards';
import { staff } from '../data/staff';
import { siteConfig } from '../data/siteData';

const heroGalleryImages = [
  {
    src: '/assets/0QvHbiLaOUuFLnHaWjCWicUzus.jpg',
    alt: 'Vicron Overseas equestrian gear manufacturing',
    width: '210px',
    height: '380px'
  },
  {
    src: '/assets/sjgluCRKlyjMgRxVUR34pUL3y0.jpg',
    alt: 'High-performance turnout rugs in action',
    width: '280px',
    height: '430px'
  },
  {
    src: '/assets/L54hZkNdJrV46P6BmeBmMAWXiGc.jpg',
    alt: 'Premium equestrian horse rugs and equipment',
    width: '520px',
    height: '500px',
    isCenter: true
  },
  {
    src: '/assets/4cSLEel9EKahqMVAriAxR1QTsSQ.jpg',
    alt: 'Rugged outdoor turnout blanket performance',
    width: '280px',
    height: '430px'
  },
  {
    src: '/assets/BWu826SEtWEAayfTNLgdmeRQk.jpg',
    alt: 'Equestrian saddle pads and halter styling',
    width: '210px',
    height: '380px'
  }
];

const featureCards = [
  {
    id: 'manufacturing-facility',
    title: '7,000+ Sq. Metre Facility',
    description:
      'Our dedicated production plant in Kanpur, India spans over 7,000+ sq. metres and is equipped with 50+ advanced specialized machines, precision cutting tables, and integrated dispatch lifts.',
    img: '/assets/UaT73cZOiccTAaBv8jCSnfCPqo.jpg',
    bgColor: '#f8f7f4',
    textColor: '#121512',
    descColor: '#575758'
  },
  {
    id: 'quality-certifications',
    title: 'ISO 9001:2015 Certified',
    description:
      'Backed by ISO 9001:2015 certified quality systems, GST, IEC, and MSME registrations. Every fabric batch undergoes rigorous tensile, waterproofing, and durability testing.',
    img: '/assets/bINQtdew4V4yRnkGBSKy5npets.jpg',
    bgColor: '#121512',
    textColor: '#ffffff',
    descColor: 'rgba(255, 255, 255, 0.78)'
  },
  {
    id: 'global-exports',
    title: 'Delivering Worldwide',
    description:
      'We proudly export to key international markets including the United States, Germany, the United Kingdom, and Australia with timely container dispatches and complete supply chain transparency.',
    img: '/assets/NlSedbpIKDD6bKGLEgqFkfvEhY.jpg',
    bgColor: '#e2b54c',
    textColor: '#121512',
    descColor: '#2b271e'
  },
  {
    id: 'custom-oem-sampling',
    title: 'Custom OEM & Sampling',
    description:
      'From custom embroidery, silicone branding, and custom hardware to rapid prototype pattern engineering, we provide seamless end-to-end bespoke manufacturing for global brands.',
    img: '/assets/RPoWK3sB4xQH5BUSV85uZlBlCrA.jpg',
    bgColor: '#f8f7f4',
    textColor: '#121512',
    descColor: '#575758'
  }
];

export default function AboutUs({ onOpenContact }) {
  return (
    <div style={{ paddingTop: '110px', backgroundColor: '#ffffff' }}>
      {/* 1. HERO SECTION: "Passion for Precision Equestrian Manufacturing" + 5-Image Gallery */}
      <section
        style={{
          padding: '60px 0 80px',
          backgroundColor: '#ffffff',
          overflow: 'hidden'
        }}
      >
        <div className="container" style={{ textAlign: 'center', maxWidth: '920px', marginBottom: '48px' }}>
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
              About Vicron Overseas • Kanpur, India
            </span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              fontSize: 'clamp(2.6rem, 5.2vw, 4.4rem)',
              fontWeight: 700,
              color: '#121512',
              lineHeight: 1.12,
              letterSpacing: '-0.025em',
              marginBottom: '20px'
            }}
          >
            Precision Equestrian<br />Manufacturing & Global Export
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontSize: 'clamp(1.02rem, 1.8vw, 1.15rem)',
              color: '#575758',
              lineHeight: 1.68,
              maxWidth: '760px',
              margin: '0 auto'
            }}
          >
            We are a dedicated manufacturer of high-quality equestrian gear based in Kanpur, India, specializing in horse rugs, saddle pads, grooming bags, halters, and stable accessories. With over 5+ years of industry experience, we combine skilled craftsmanship with modern production machinery to serve riders, retailers, and brands worldwide.
          </motion.p>
        </div>

        {/* 5-Image Curved Banner Gallery */}
        <div className="container" style={{ maxWidth: '1440px', padding: '0 16px' }}>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="about-gallery-container"
          >
            {heroGalleryImages.map((img, idx) => (
              <div
                key={idx}
                className="about-gallery-item"
                style={{
                  width: img.width,
                  height: img.height,
                  flexGrow: img.isCenter ? 1.8 : 1,
                  maxWidth: img.isCenter ? '560px' : '300px',
                  minWidth: img.isCenter ? '320px' : '180px'
                }}
              >
                <img src={img.src} alt={img.alt} loading="lazy" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 2. SECTION 2: "Delivering Worldwide, Trusted by Global Brands" */}
      <section
        className="section-padding"
        style={{
          backgroundColor: '#ffffff',
          paddingTop: '40px',
          paddingBottom: '100px'
        }}
      >
        <div className="container">
          {/* Section Header Row */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: '32px',
              marginBottom: '52px',
              flexWrap: 'wrap'
            }}
          >
            <div style={{ flex: '1 1 420px', maxWidth: '600px' }}>
              <h2
                style={{
                  fontSize: 'clamp(2.4rem, 4.4vw, 3.6rem)',
                  fontWeight: 700,
                  color: '#121512',
                  lineHeight: 1.12,
                  letterSpacing: '-0.025em',
                  margin: 0
                }}
              >
                Delivering Around The World,<br />Trusted by Global Brands
              </h2>
            </div>

            <div style={{ flex: '1 1 360px', maxWidth: '520px', paddingTop: '6px' }}>
              <p
                style={{
                  fontSize: '1.02rem',
                  lineHeight: 1.68,
                  color: '#575758',
                  margin: 0
                }}
              >
                We serve a diverse global clientele across the United States, Germany, the United Kingdom, and Australia. With a well-established logistics network, export expertise, and strict quality control, we ensure seamless supply chain coordination from sampling to container delivery.
              </p>
            </div>
          </div>

          {/* 2-Column Grid: Featured Image Card + 2x2 Feature Cards */}
          <div className="about-trusted-grid">
            {/* Left Featured Card with Rotating Award Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55 }}
              className="about-trusted-featured"
              style={{
                position: 'relative',
                borderRadius: '28px',
                overflow: 'hidden',
                minHeight: '580px',
                boxShadow: '0 8px 30px rgba(0, 0, 0, 0.05)',
                display: 'flex',
                flexDirection: 'column'
              }}
            >
              <img
                src="/assets/nzI137CfxllkvPXf3YuDbzLyY.jpg"
                alt="Vicron Overseas Manufacturing Facility"
                loading="lazy"
                decoding="async"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: 'center 20%'
                }}
              />

              {/* Rotating Award Stamp Badge on Top-Left */}
              <div
                style={{
                  position: 'absolute',
                  top: '32px',
                  left: '32px',
                  width: '124px',
                  height: '124px',
                  zIndex: 4,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                {/* Rotating Circular Text SVG */}
                <img
                  src="/assets/H3krHVPuwquXZERbYZl2CuJuDqM.svg"
                  alt="ISO 9001 Certified Exporter"
                  className="spin-badge-anim"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 2px 8px rgba(0,0,0,0.3))'
                  }}
                />
                {/* Static Inner Spiral Emblem */}
                <img
                  src="/assets/ZI3ASkn0aIHMXM6OwTWd0WWPsWk.svg"
                  alt="Vicron Overseas Emblem"
                  style={{
                    position: 'absolute',
                    width: '36px',
                    height: '36px',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))'
                  }}
                />
              </div>
            </motion.div>

            {/* Right 2x2 Feature Cards Grid */}
            <div className="about-cards-2x2">
              {featureCards.map((card, idx) => (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  style={{
                    backgroundColor: card.bgColor,
                    borderRadius: '24px',
                    padding: '30px 26px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-start',
                    boxShadow: '0 4px 20px rgba(0, 0, 0, 0.03)',
                    transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                  }}
                >
                  {/* Card Thumbnail */}
                  <div
                    style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: '16px',
                      overflow: 'hidden',
                      marginBottom: '26px',
                      flexShrink: 0
                    }}
                  >
                    <img
                      src={card.img}
                      alt={card.title}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>

                  {/* Card Title */}
                  <h3
                    style={{
                      fontSize: '1.35rem',
                      fontWeight: 700,
                      color: card.textColor,
                      marginBottom: '12px',
                      letterSpacing: '-0.015em'
                    }}
                  >
                    {card.title}
                  </h3>

                  {/* Card Description */}
                  <p
                    style={{
                      fontSize: '0.92rem',
                      lineHeight: 1.62,
                      color: card.descColor,
                      margin: 0,
                      marginBottom: card.id === 'quality-certifications' ? '14px' : '0'
                    }}
                  >
                    {card.description}
                  </p>

                  {card.id === 'quality-certifications' && (
                    <Link
                      to="/certifications"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        color: '#ffcb66',
                        textDecoration: 'none',
                        marginTop: 'auto'
                      }}
                    >
                      <span>View Official Certifications</span>
                      <ArrowUpRight size={15} />
                    </Link>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR MISSION */}
      <section
        style={{
          padding: '70px 24px',
          backgroundColor: '#f8f7f4',
          borderTop: '1px solid rgba(0, 0, 0, 0.05)',
          borderBottom: '1px solid rgba(0, 0, 0, 0.05)'
        }}
      >
        <div className="container" style={{ maxWidth: '960px', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              padding: '6px 18px',
              borderRadius: '9999px',
              border: '1px solid rgba(0, 0, 0, 0.12)',
              backgroundColor: '#ffffff',
              marginBottom: '18px'
            }}
          >
            <span style={{ fontSize: '0.88rem', fontWeight: 600, color: 'var(--accent-gold)' }}>
              OUR MISSION & PURPOSE
            </span>
          </div>
          <h2
            style={{
              fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)',
              fontWeight: 800,
              color: 'var(--text-main)',
              lineHeight: 1.2,
              marginBottom: '24px'
            }}
          >
            "To manufacture reliable, high-quality equestrian gear that enhances the comfort, safety, and performance of both horse and rider."
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.7, maxWidth: '780px', margin: '0 auto' }}>
            We are committed to precision craftsmanship, consistent quality, and transparent business practices while building long-term partnerships with our clients worldwide across sampling, bulk production, and timely container delivery.
          </p>
        </div>
      </section>

      {/* 4. MEET THE LEADERSHIP TEAM */}
      <section
        className="section-padding"
        style={{
          backgroundColor: '#ffffff'
        }}
      >
        <div className="container">
          <SectionHeader
            badge="Leadership & Craftsmanship"
            title="The Team Behind Vicron Overseas"
            description="Our executive management, master pattern engineers, and quality assurance specialists are devoted to global equestrian manufacturing excellence."
          />

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '32px'
            }}
          >
            {staff.map((member) => (
              <StaffCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA BANNER */}
      <section className="section-padding" style={{ backgroundColor: '#f8f7f4' }}>
        <div className="container">
          <div
            style={{
              padding: '64px 40px',
              backgroundColor: '#ffffff',
              borderRadius: '28px',
              border: '1px solid rgba(0, 0, 0, 0.08)',
              textAlign: 'center',
              maxWidth: '840px',
              margin: '0 auto',
              boxShadow: '0 16px 40px rgba(0,0,0,0.04)'
            }}
          >
            <h2 style={{ fontSize: '2.4rem', color: 'var(--text-main)', marginBottom: '16px' }}>
              Partner With Vicron Overseas
            </h2>
            <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', marginBottom: '32px', maxWidth: '580px', margin: '0 auto 32px' }}>
              Contact our Kanpur manufacturing and export headquarters to request physical samples, material catalogs, or schedule a virtual factory tour.
            </p>
            <button onClick={() => onOpenContact && onOpenContact('B2B Partnership Inquiry')} className="btn-primary" style={{ padding: '16px 36px' }}>
              <span>Contact Export Team</span>
              <ArrowUpRight size={18} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
