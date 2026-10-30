import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2, MessageSquare } from 'lucide-react';
import { siteConfig } from '../data/siteData';
import { openWhatsAppQuote } from '../utils/whatsapp';

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    program: 'Horse Rugs & Blankets Bulk Order',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [lastWaUrl, setLastWaUrl] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = openWhatsAppQuote(formData, 'Export Quotation & Samples Request');
    setLastWaUrl(url);
    setSubmitted(true);
  };

  return (
    <div style={{ paddingTop: '110px', backgroundColor: '#ffffff' }}>
      {/* Header */}
      <section style={{ padding: 'clamp(40px, 6vw, 60px) 16px 30px', textAlign: 'center', backgroundColor: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '840px' }}>
          <div className="badge" style={{ marginBottom: '16px' }}>
            <span className="badge-dot" />
            <span>Global Export & Manufacturing Desk</span>
          </div>
          <h1 style={{ fontSize: 'clamp(2.3rem, 5vw, 4rem)', marginBottom: '18px', color: 'var(--text-main)', lineHeight: 1.15 }}>
            Get in Touch With Vicron Overseas
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: 'clamp(0.95rem, 1.2vw, 1.1rem)', lineHeight: 1.6 }}>
            Whether you are inquiring about horse rug bulk production, private label sampling, custom equestrian bags, or international export shipping, our export team in Kanpur, India is ready to assist you.
          </p>
        </div>
      </section>

      {/* Main Content: Info Cards + Form */}
      <section className="section-padding" style={{ paddingTop: '10px', backgroundColor: '#ffffff' }}>
        <div className="container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 300px), 1fr))',
              gap: 'clamp(28px, 4vw, 48px)',
              alignItems: 'start'
            }}
          >
            {/* Left: Contact Info & Hours */}
            <div>
              <h2 style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2rem)', marginBottom: '18px', color: 'var(--text-main)' }}>
                Manufacturing & Export Desk
              </h2>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.98rem', lineHeight: 1.65, marginBottom: '28px' }}>
                Our 7,000+ sq. metre manufacturing facility and export headquarters are located in the historic equestrian manufacturing hub of Kanpur, Uttar Pradesh, India.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '40px' }}>
                <div
                  className="card-dark"
                  style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '16px', backgroundColor: '#ffffff' }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(197, 146, 35, 0.1)',
                      border: '1px solid var(--border-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-gold)',
                      flexShrink: 0
                    }}
                  >
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '6px' }}>Factory & Office Location</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.5 }}>
                      <p style={{ margin: 0 }}>
                        <strong style={{ color: 'var(--text-main)' }}>Office Address:</strong> {siteConfig.officeAddress}
                      </p>
                      <p style={{ margin: 0 }}>
                        <strong style={{ color: 'var(--text-main)' }}>Works Address:</strong> {siteConfig.worksAddress}
                      </p>
                    </div>
                  </div>
                </div>

                <div
                  className="card-dark"
                  style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '16px', backgroundColor: '#ffffff' }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(197, 146, 35, 0.1)',
                      border: '1px solid var(--border-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-gold)',
                      flexShrink: 0
                    }}
                  >
                    <Phone size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '4px' }}>Phone / WhatsApp Support</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <a href={`tel:${siteConfig.phone.replace(/\s+/g, '')}`} style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                        {siteConfig.phone}
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  className="card-dark"
                  style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '16px', backgroundColor: '#ffffff' }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(197, 146, 35, 0.1)',
                      border: '1px solid var(--border-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-gold)',
                      flexShrink: 0
                    }}
                  >
                    <Mail size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '4px' }}>Export Inquiries Email</h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <a href={`mailto:${siteConfig.email}`} style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                        {siteConfig.email}
                      </a>
                    </div>
                  </div>
                </div>

                <div
                  className="card-dark"
                  style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '16px', backgroundColor: '#ffffff' }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(0, 119, 181, 0.1)',
                      border: '1px solid rgba(0, 119, 181, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#0077b5',
                      flexShrink: 0
                    }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45c-.9 0-1.63.73-1.63 1.63 0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.63-1.63-1.63z" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '4px' }}>LinkedIn Profile</h4>
                    <a
                      href={siteConfig.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#0077b5', fontSize: '0.92rem', textDecoration: 'none', fontWeight: 500 }}
                    >
                      Connect on LinkedIn &rarr;
                    </a>
                  </div>
                </div>

                <div
                  className="card-dark"
                  style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '16px', backgroundColor: '#ffffff' }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(225, 48, 108, 0.1)',
                      border: '1px solid rgba(225, 48, 108, 0.25)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#E1306C',
                      flexShrink: 0
                    }}
                  >
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '4px' }}>Instagram</h4>
                    <a
                      href={siteConfig.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#E1306C', fontSize: '0.92rem', textDecoration: 'none', fontWeight: 500 }}
                    >
                      Follow @vicron.overseas &rarr;
                    </a>
                  </div>
                </div>

                <div
                  className="card-dark"
                  style={{ padding: '24px', display: 'flex', alignItems: 'flex-start', gap: '16px', backgroundColor: '#ffffff' }}
                >
                  <div
                    style={{
                      width: '46px',
                      height: '46px',
                      borderRadius: '12px',
                      backgroundColor: 'rgba(197, 146, 35, 0.1)',
                      border: '1px solid var(--border-gold)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--accent-gold)',
                      flexShrink: 0
                    }}
                  >
                    <Clock size={22} />
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: 'var(--text-main)', marginBottom: '4px' }}>Working Hours</h4>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.5 }}>
                      {siteConfig.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Interactive Form */}
            <div
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid rgba(0, 0, 0, 0.08)',
                borderRadius: '28px',
                padding: 'clamp(22px, 4vw, 40px)',
                boxShadow: '0 20px 50px rgba(0, 0, 0, 0.06)'
              }}
            >
              {submitted ? (
                <div style={{ textAlign: 'center', padding: '48px 20px' }}>
                  <div
                    style={{
                      width: '72px',
                      height: '72px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(37, 211, 102, 0.15)',
                      border: '2px solid #25D366',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 24px'
                    }}
                  >
                    <CheckCircle2 size={40} color="#25D366" />
                  </div>
                  <h3 style={{ fontSize: '2rem', marginBottom: '12px', color: 'var(--text-main)' }}>
                    Opening WhatsApp...
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6, maxWidth: '460px', margin: '0 auto 28px' }}>
                    Thank you, {formData.name}. Your export specifications have been compiled and transferred directly to our export desk on WhatsApp.
                  </p>
                  <div style={{ display: 'flex', gap: '14px', justifyContent: 'center', flexWrap: 'wrap' }}>
                    {lastWaUrl && (
                      <a
                        href={lastWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{ padding: '14px 28px', backgroundColor: '#25D366', borderColor: '#25D366' }}
                      >
                        <span>Click Here if WhatsApp Did Not Open</span>
                        <MessageSquare size={16} />
                      </a>
                    )}
                    <button
                      onClick={() => setSubmitted(false)}
                      className="btn-secondary"
                      style={{ padding: '14px 28px' }}
                    >
                      <span>Send Another Inquiry</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <h3 style={{ fontSize: '1.8rem', marginBottom: '8px', color: 'var(--text-main)' }}>
                    Request Quotation or Samples
                  </h3>
                  <p style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '28px' }}>
                    Fill out the form below to receive our latest B2B export price list and sample swatch information.
                  </p>

                  <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                        Your Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. John Doe"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '14px 18px',
                          backgroundColor: '#f8f7f4',
                          border: '1px solid rgba(0, 0, 0, 0.1)',
                          borderRadius: '12px',
                          color: 'var(--text-main)',
                          outline: 'none',
                          fontSize: '0.95rem'
                        }}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                          Email Address *
                        </label>
                        <input
                          type="email"
                          required
                          placeholder="e.g. buyer@equinecompany.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '14px 18px',
                            backgroundColor: '#f8f7f4',
                            border: '1px solid rgba(0, 0, 0, 0.1)',
                            borderRadius: '12px',
                            color: 'var(--text-main)',
                            outline: 'none',
                            fontSize: '0.95rem'
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                          Phone / WhatsApp Number
                        </label>
                        <input
                          type="tel"
                          placeholder="e.g. +1 (555) 123-4567"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '14px 18px',
                            backgroundColor: '#f8f7f4',
                            border: '1px solid rgba(0, 0, 0, 0.1)',
                            borderRadius: '12px',
                            color: 'var(--text-main)',
                            outline: 'none',
                            fontSize: '0.95rem'
                          }}
                        />
                      </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px' }}>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                          Company / Brand Name
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Apex Equestrian Ltd"
                          value={formData.company}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '14px 18px',
                            backgroundColor: '#f8f7f4',
                            border: '1px solid rgba(0, 0, 0, 0.1)',
                            borderRadius: '12px',
                            color: 'var(--text-main)',
                            outline: 'none',
                            fontSize: '0.95rem'
                          }}
                        />
                      </div>
                      <div>
                        <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                          Country of Import
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. USA, Germany, UK, Australia"
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          style={{
                            width: '100%',
                            padding: '14px 18px',
                            backgroundColor: '#f8f7f4',
                            border: '1px solid rgba(0, 0, 0, 0.1)',
                            borderRadius: '12px',
                            color: 'var(--text-main)',
                            outline: 'none',
                            fontSize: '0.95rem'
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                        Product Category / Service of Interest
                      </label>
                      <select
                        value={formData.program}
                        onChange={(e) => setFormData({ ...formData, program: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '14px 18px',
                          backgroundColor: '#f8f7f4',
                          border: '1px solid rgba(0, 0, 0, 0.1)',
                          borderRadius: '12px',
                          color: 'var(--text-main)',
                          outline: 'none',
                          fontSize: '0.95rem'
                        }}
                      >
                        <option value="Halters Bulk Order">Halters Bulk Order</option>
                        <option value="Horse Boots Bulk Order">Horse Boots Bulk Order</option>
                        <option value="Equestrian Bags & Luggage Inquiry">Equestrian Bags & Luggage Inquiry</option>
                        <option value="Saddle Pads Bulk Order">Saddle Pads Bulk Order</option>
                        <option value="Custom OEM & Private Label Sampling">Custom OEM & Private Label Sampling</option>
                        <option value="Worldwide Export & Distribution Partnership">Worldwide Export & Distribution Partnership</option>
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '6px' }}>
                        Your Inquiry & Specifications
                      </label>
                      <textarea
                        rows={4}
                        placeholder="Please include product codes, estimated quantities, custom branding requirements, or destination port..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        style={{
                          width: '100%',
                          padding: '14px 18px',
                          backgroundColor: '#f8f7f4',
                          border: '1px solid rgba(0, 0, 0, 0.1)',
                          borderRadius: '12px',
                          color: 'var(--text-main)',
                          outline: 'none',
                          fontSize: '0.95rem',
                          resize: 'vertical'
                        }}
                      />
                    </div>

                    <button
                      type="submit"
                      className="btn-primary"
                      style={{ width: '100%', padding: '16px', fontSize: '1.02rem', marginTop: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}
                    >
                      <span>Submit & Chat on WhatsApp</span>
                      <MessageSquare size={16} />
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
