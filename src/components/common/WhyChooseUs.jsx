import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const features = [
  {
    number: '01.',
    title: '50+ Specialized Machines',
    description:
      'Our facility is equipped with automated pattern sewing, computerized quilting, and heavy-duty stitching machinery enabling efficient mass production and consistent quality output.'
  },
  {
    number: '02.',
    title: 'ISO 9001:2015 Quality Systems',
    description:
      'Strict multi-stage testing covers raw fabric tensile strength, waterproof membrane verification, seam durability, and pre-dispatch inspection for zero-defect global delivery.',
    link: '/certifications',
    linkText: 'View Certifications'
  },
  {
    number: '03.',
    title: 'Custom OEM & Sampling',
    description:
      'We work closely with clients to develop custom designs, specific dimension requirements, custom colorways, embroidery, silicone logos, and custom-molded metal hardware.'
  },
  {
    number: '04.',
    title: 'Worldwide Export Logistics',
    description:
      'Seamless supply chain execution with complete export compliance (IEC & GST), serving major equestrian markets across the USA, Germany, the UK, and Australia.',
    link: '/certifications',
    linkText: 'View Export Credentials'
  }
];

export default function WhyChooseUs({ className = '' }) {
  return (
    <section
      className={`section-padding ${className}`}
      style={{
        backgroundColor: '#ffffff',
        position: 'relative'
      }}
    >
      <div className="container">
        {/* TOP HEADER */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '32px',
            marginBottom: '48px',
            flexWrap: 'wrap'
          }}
        >
          {/* Left Title & Badge */}
          <div style={{ flex: '1 1 420px', maxWidth: '620px' }}>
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
                Why Partner With Vicron Overseas
              </span>
            </div>

            {/* Main Heading */}
            <h2
              style={{
                fontSize: 'clamp(2.3rem, 4vw, 3.4rem)',
                fontWeight: 700,
                color: '#121512',
                lineHeight: 1.12,
                letterSpacing: '-0.025em',
                margin: 0
              }}
            >
              Trusted by Global Brands,<br />Engineered for Horses
            </h2>
          </div>

          {/* Right Description Paragraph */}
          <div
            style={{
              flex: '1 1 340px',
              maxWidth: '480px',
              paddingTop: '8px'
            }}
          >
            <p
              style={{
                fontSize: '0.96rem',
                lineHeight: 1.68,
                color: '#5c645c',
                margin: 0
              }}
            >
              Driven by reliability, customization, and long-term partnerships, Vicron Overseas is a trusted manufacturing partner for equestrian brands, retailers, and wholesalers worldwide.
            </p>
          </div>
        </div>

        {/* MAIN GRID */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(300px, 1fr) 1.25fr',
            gap: '20px',
            alignItems: 'stretch'
          }}
          className="why-choose-us-grid"
        >
          {/* LEFT FEATURED CARD (Manufacturing Plant) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5 }}
            style={{
              position: 'relative',
              borderRadius: '24px',
              overflow: 'hidden',
              minHeight: 'clamp(400px, 50vw, 480px)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.04)'
            }}
            className="why-choose-featured-card"
          >
            {/* Background Image */}
            <img
              src="/assets/manufacturing unit  (1).jpg"
              alt="Vicron Overseas 7000+ sq metre manufacturing facility"
              loading="lazy"
              decoding="async"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 40%',
                transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              className="featured-bg-img"
            />

            {/* Top Right Vicron Logo */}
            <div
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                zIndex: 3
              }}
            >
              <img
                src="/assets/vicron-logo-white-bold.png"
                alt="Vicron Logo"
                style={{
                  width: '32px',
                  height: '32px',
                  objectFit: 'contain',
                  filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.6))'
                }}
              />
            </div>

            {/* Dark Gradient Overlay */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.15) 35%, rgba(14, 18, 14, 0.82) 70%, rgba(10, 14, 10, 0.95) 100%)',
                zIndex: 1
              }}
            />

            {/* Content Over Overlay */}
            <div
              style={{
                position: 'relative',
                zIndex: 2,
                padding: 'clamp(24px, 4vw, 36px) clamp(20px, 3.5vw, 30px) clamp(22px, 3.5vw, 32px)'
              }}
            >
              <h3
                style={{
                  fontSize: 'clamp(1.25rem, 2vw, 1.45rem)',
                  fontWeight: 700,
                  color: '#ffffff',
                  marginBottom: '8px',
                  letterSpacing: '-0.01em'
                }}
              >
                7,000+ Sq. Metre Facility
              </h3>
              <p
                style={{
                  fontSize: 'clamp(0.85rem, 1.1vw, 0.90rem)',
                  lineHeight: 1.6,
                  color: 'rgba(255, 255, 255, 0.9)',
                  marginBottom: '18px',
                  maxWidth: '96%'
                }}
              >
                Located in Kanpur, India, our expansive production infrastructure integrates precision fabric cutting tables, dedicated stitching lines, and a high-capacity dispatch area with an attached lift for fast international container loading.
              </p>
              <div>
                <Link
                  to="/our-equipments"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    transition: 'all 0.25s ease'
                  }}
                  className="more-about-us-link"
                >
                  <span>Explore Products</span>
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>
          </motion.div>

          {/* RIGHT 2x2 GRID OF 4 PILLARS */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(2, 1fr)',
              gap: '16px'
            }}
            className="why-choose-pillars-grid"
          >
            {features.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                style={{
                  backgroundColor: '#eae7df',
                  borderRadius: '24px',
                  padding: 'clamp(20px, 3vw, 28px) clamp(18px, 2.5vw, 24px)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: '1px solid rgba(0, 0, 0, 0.03)',
                  transition: 'transform 0.3s ease, box-shadow 0.3s ease'
                }}
                className="why-choose-card"
              >
                {/* Top Number & Sunburst Icon */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: '18px'
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.86rem',
                      fontWeight: 500,
                      color: '#6e756e',
                      letterSpacing: '0.02em'
                    }}
                  >
                    {item.number}
                  </span>
                  <img
                    src="/assets/vicron-logo-black.png"
                    alt="Vicron Logo"
                    style={{
                      width: '26px',
                      height: '26px',
                      objectFit: 'contain',
                      opacity: 0.75
                    }}
                  />
                </div>

                {/* Title & Description */}
                <div>
                  <h3
                    style={{
                      fontSize: 'clamp(1.1rem, 1.6vw, 1.25rem)',
                      fontWeight: 700,
                      color: '#141814',
                      marginBottom: '8px',
                      letterSpacing: '-0.015em'
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 'clamp(0.84rem, 1vw, 0.88rem)',
                      lineHeight: 1.58,
                      color: '#545c54',
                      margin: 0,
                      marginBottom: item.link ? '10px' : '0'
                    }}
                  >
                    {item.description}
                  </p>
                  {item.link && (
                    <Link
                      to={item.link}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px',
                        fontSize: '0.84rem',
                        fontWeight: 700,
                        color: '#121512',
                        textDecoration: 'none'
                      }}
                    >
                      <span>{item.linkText}</span>
                      <ArrowUpRight size={14} color="#c59223" />
                    </Link>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
