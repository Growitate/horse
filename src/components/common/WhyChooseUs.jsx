import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const SunburstIcon = ({ color = 'currentColor', size = 30, className = '', style = {} }) => (
  <svg
    width={size}
    height={Math.round(size * 1.185)}
    viewBox="0 0 70 83"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    style={{ flexShrink: 0, ...style }}
  >
    <path
      fill={color}
      d="M38.143 1.217C46.175-1.2 58.086 11.727 64.97 30.463l.322.89c6.643 18.696 5.703 36.011-2.203 38.917l-.38.127c-1.68.505-3.53.338-5.468-.412-1.067 1.964-2.49 3.35-4.27 4.003l-.38.127c-1.802.542-3.798.31-5.89-.585-1.087 2.18-2.581 3.71-4.48 4.407l-.38.127c-1.68.505-3.53.338-5.468-.412-1.066 1.965-2.49 3.349-4.27 4.002l-.38.128c-7.904 2.377-19.566-10.104-26.495-28.36l-.332-.887c-6.993-19.033-6.15-36.856 1.882-39.807l.38-.127c1.679-.505 3.527-.337 5.465.413 1.067-1.965 2.494-3.35 4.273-4.003l.38-.127c1.8-.542 3.796-.31 5.887.583 1.087-2.18 2.584-3.707 4.483-4.405l.379-.127c1.68-.505 3.529-.338 5.467.412 1.066-1.966 2.492-3.35 4.272-4.004zm10.67 62.43c-.13 3.518-.7 6.573-1.698 8.974 2.068.88 3.922 1.012 5.511.429 1.472-.541 2.718-1.698 3.694-3.462-2.438-1.157-4.993-3.192-7.507-5.94ZM38.108 2.282c-1.471.54-2.72 1.697-3.695 3.462 7.115 3.375 15.221 14.237 20.44 28.437l.321.891c4.93 13.873 5.682 26.985 2.512 34.014 1.886.713 3.586.786 5.058.245 1.685-.62 3.077-2.045 4.103-4.269 1.028-2.228 1.652-5.19 1.818-8.712.333-7.04-1.172-16.12-4.634-25.542S55.838 13.492 51.026 8.341c-2.407-2.576-4.8-4.43-7.027-5.462-2.221-1.03-4.205-1.216-5.89-.597ZM7.123 13.667c-1.685.619-3.078 2.045-4.104 4.269-1.027 2.228-1.65 5.19-1.817 8.712-.333 7.04 1.171 16.12 4.633 25.542s8.194 17.316 13.006 22.466c2.407 2.577 4.8 4.43 7.026 5.463 2.221 1.03 4.206 1.216 5.891.597 1.472-.54 2.719-1.697 3.695-3.461-6.967-3.305-14.883-13.786-20.108-27.55l-.33-.887c-5.218-14.2-6.073-27.726-2.836-34.905-1.886-.713-3.584-.787-5.056-.246m31.572 53.699c-.137 3.722-.767 6.927-1.877 9.387 1.887.713 3.587.786 5.058.245 1.589-.583 2.915-1.884 3.92-3.892-2.314-1.185-4.725-3.144-7.101-5.74M33.966 6.638c-1.004 2.219-1.615 5.149-1.779 8.625q-.035.723-.042 1.473c4.475 5.241 8.76 12.69 11.957 21.394l.322.89c2.981 8.39 4.433 16.5 4.416 23.156q.492.567.986 1.096c2.377 2.543 4.739 4.38 6.94 5.421 1.005-2.218 1.617-5.148 1.782-8.625.332-7.04-1.173-16.12-4.635-25.542S45.72 17.21 40.908 12.06c-2.376-2.544-4.74-4.381-6.942-5.422M13.1 14.305c-1.005 2.219-1.615 5.149-1.78 8.625-.332 7.041 1.172 16.12 4.634 25.543s8.194 17.316 13.006 22.466c2.376 2.543 4.738 4.38 6.94 5.421 1.005-2.218 1.617-5.148 1.78-8.625q.035-.722.042-1.47C33.4 61.203 29.256 54.08 26.096 45.756l-.33-.887c-3.2-8.705-4.759-17.157-4.74-24.049a41 41 0 0 0-.984-1.094c-2.377-2.543-4.74-4.38-6.942-5.42Zm10.556-3.5c-.89 2.158-1.432 4.93-1.586 8.177q-.033.72-.042 1.47c4.475 5.241 8.759 12.691 11.957 21.396l.322.89c2.981 8.39 4.434 16.5 4.417 23.157q.492.566.986 1.095c2.219 2.375 4.426 4.134 6.501 5.204.89-2.159 1.434-4.93 1.588-8.177q.033-.72.041-1.47c-4.322-5.062-8.466-12.185-11.626-20.509l-.331-.887c-3.199-8.705-4.758-17.157-4.74-24.048a41 41 0 0 0-.983-1.094c-2.22-2.376-4.428-4.135-6.504-5.205Zm8.5 7.508c.156 6.521 1.685 14.38 4.665 22.493s6.904 15.09 11.008 20.161c-.156-6.522-1.684-14.38-4.664-22.492-2.981-8.113-6.904-15.091-11.008-20.162ZM22.039 22.03c.155 6.522 1.684 14.381 4.665 22.494s6.903 15.09 11.007 20.16c-.156-6.521-1.684-14.38-4.664-22.491C30.065 34.08 26.142 27.1 22.038 22.03ZM17.24 9.95c-1.472.54-2.721 1.695-3.697 3.46 2.439 1.157 4.995 3.192 7.51 5.94.13-3.516.697-6.572 1.695-8.973-2.067-.88-3.92-1.011-5.508-.428ZM27.991 6c-1.588.584-2.917 1.883-3.923 3.892 2.316 1.184 4.727 3.145 7.103 5.741.138-3.722.766-6.927 1.876-9.387C31.16 5.532 29.462 5.46 27.99 6Z"
    />
  </svg>
);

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
              src="/assets/XSHU09wyh0gz2sbis7SfR8Vo5c.jpg"
              alt="Vicron Overseas 7000+ sq metre manufacturing facility"
              loading="lazy"
              decoding="async"
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 25%',
                transition: 'transform 0.7s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              className="featured-bg-img"
            />

            {/* Top Right Sunburst Flower Icon */}
            <div
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                zIndex: 3
              }}
            >
              <SunburstIcon color="#ffffff" size={30} />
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
                  <SunburstIcon color="#5c635b" size={26} />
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
