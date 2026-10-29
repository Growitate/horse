import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Eye, 
  X, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  FileText, 
  ShieldCheck 
} from 'lucide-react';
import { certificatesData } from '../data/certificates';

export default function Certifications() {
  const [activePageMap, setActivePageMap] = useState({
    'iso-9001-certificate': 0,
    'iec-certificate': 0,
    'udyam-registration': 0,
    'gst-certificate': 0
  });

  // Lightbox Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalCert, setModalCert] = useState(null);
  const [modalPageIndex, setModalPageIndex] = useState(0);
  const [zoomLevel, setZoomLevel] = useState(1);

  const handleOpenModal = (cert, pageIdx = 0) => {
    setModalCert(cert);
    setModalPageIndex(pageIdx);
    setZoomLevel(1);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setModalCert(null);
    setZoomLevel(1);
  };

  const handlePageChange = (certId, pageIdx) => {
    setActivePageMap(prev => ({ ...prev, [certId]: pageIdx }));
  };

  // Keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!modalOpen || !modalCert) return;
      if (e.key === 'Escape') {
        handleCloseModal();
      } else if (e.key === 'ArrowRight') {
        setModalPageIndex(prev => (prev + 1) % modalCert.pages.length);
      } else if (e.key === 'ArrowLeft') {
        setModalPageIndex(prev => (prev - 1 + modalCert.pages.length) % modalCert.pages.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, modalCert]);

  return (
    <div style={{ paddingTop: '110px', paddingBottom: '90px', backgroundColor: '#ffffff', minHeight: '100vh' }}>
      
      {/* 1. HERO SECTION */}
      <section style={{ padding: '40px 0 50px', backgroundColor: '#ffffff' }}>
        <div className="container" style={{ textAlign: 'center', maxWidth: '860px' }}>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 18px',
              borderRadius: '9999px',
              border: '1px solid rgba(197, 146, 35, 0.35)',
              backgroundColor: 'rgba(197, 146, 35, 0.08)',
              marginBottom: '18px'
            }}
          >
            <ShieldCheck size={16} color="#c59223" />
            <span
              style={{
                fontSize: '0.85rem',
                fontWeight: 700,
                color: '#8f630a',
                letterSpacing: '0.04em',
                textTransform: 'uppercase'
              }}
            >
              Government Certifications & Licenses
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            style={{
              fontSize: 'clamp(2.4rem, 4.5vw, 3.8rem)',
              fontWeight: 800,
              color: '#121512',
              lineHeight: 1.15,
              letterSpacing: '-0.025em',
              marginBottom: '16px'
            }}
          >
            Official Enterprise Certifications
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            style={{
              fontSize: 'clamp(1rem, 1.6vw, 1.12rem)',
              color: '#5c645c',
              lineHeight: 1.68,
              maxWidth: '720px',
              margin: '0 auto'
            }}
          >
            Official statutory documents, ISO 9001:2015 Quality Management Systems accreditation (IAF & EGAC), and government export licenses for <strong>Vicron Overseas</strong>, including our Importer-Exporter Code (DGFT), Udyam MSME Registration, and GST Certification.
          </motion.p>
        </div>
      </section>

      {/* 2. CERTIFICATES SHOWCASE */}
      <section style={{ padding: '10px 0 60px', backgroundColor: '#ffffff' }}>
        <div className="container" style={{ maxWidth: '1200px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '50px' }}>
            {certificatesData.map((cert, index) => {
              const activePage = activePageMap[cert.id] || 0;
              const currentPageObj = cert.pages[activePage] || cert.pages[0];

              return (
                <motion.div
                  key={cert.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  style={{
                    backgroundColor: '#ffffff',
                    borderRadius: '24px',
                    border: '1px solid rgba(0, 0, 0, 0.1)',
                    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
                    overflow: 'hidden',
                    display: 'grid',
                    gridTemplateColumns: 'minmax(300px, 1fr) 1.25fr'
                  }}
                  className="cert-card-grid"
                >
                  {/* Left Column: Details & Actions */}
                  <div
                    style={{
                      padding: '36px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      backgroundColor: '#faf9f6',
                      borderRight: '1px solid rgba(0, 0, 0, 0.08)'
                    }}
                    className="cert-info-column"
                  >
                    <div>
                      {/* Badge */}
                      <div style={{ marginBottom: '16px' }}>
                        <span
                          style={{
                            display: 'inline-block',
                            padding: '5px 14px',
                            borderRadius: '9999px',
                            backgroundColor: '#121512',
                            color: '#ffcb66',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            letterSpacing: '0.04em',
                            textTransform: 'uppercase'
                          }}
                        >
                          {cert.badge}
                        </span>
                      </div>

                      {/* Title */}
                      <h2
                        style={{
                          fontSize: 'clamp(1.4rem, 2.2vw, 1.8rem)',
                          fontWeight: 800,
                          color: '#121512',
                          lineHeight: 1.22,
                          marginBottom: '12px',
                          letterSpacing: '-0.015em'
                        }}
                      >
                        {cert.title}
                      </h2>

                      {/* Summary */}
                      <p
                        style={{
                          fontSize: '0.92rem',
                          color: '#555855',
                          lineHeight: 1.6,
                          marginBottom: '22px'
                        }}
                      >
                        {cert.summary}
                      </p>

                      {/* Registration Number Box */}
                      <div
                        style={{
                          padding: '16px 20px',
                          borderRadius: '14px',
                          backgroundColor: '#ffffff',
                          border: '1px solid rgba(0, 0, 0, 0.1)',
                          marginBottom: '22px'
                        }}
                      >
                        <div
                          style={{
                            fontSize: '0.76rem',
                            fontWeight: 700,
                            color: '#8f630a',
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em',
                            marginBottom: '3px'
                          }}
                        >
                          {cert.regNumberLabel}
                        </div>
                        <div
                          style={{
                            fontSize: '1.18rem',
                            fontWeight: 800,
                            color: '#121512',
                            fontFamily: 'monospace'
                          }}
                        >
                          {cert.regNumber}
                        </div>
                      </div>

                      {/* Metadata */}
                      <div
                        style={{
                          fontSize: '0.86rem',
                          color: '#555855',
                          lineHeight: 1.6,
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '6px',
                          padding: '14px',
                          borderRadius: '12px',
                          backgroundColor: 'rgba(0, 0, 0, 0.02)',
                          borderLeft: '3px solid #c59223',
                          marginBottom: '24px'
                        }}
                      >
                        <div><strong>Authority:</strong> {cert.authority}</div>
                        <div><strong>Enterprise Name:</strong> {cert.entityName}</div>
                        <div><strong>Issue Date:</strong> {cert.dateOfIssue}</div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div>
                      <button
                        onClick={() => handleOpenModal(cert, activePage)}
                        className="btn-primary"
                        style={{
                          width: '100%',
                          padding: '13px 20px',
                          fontSize: '0.92rem',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          gap: '8px'
                        }}
                      >
                        <Eye size={17} />
                        <span>Inspect Certificate</span>
                      </button>
                    </div>
                  </div>

                  {/* Right Column: Exact Document Page Preview */}
                  <div
                    style={{
                      padding: '30px',
                      backgroundColor: '#f2efe9',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                    className="cert-preview-column"
                  >
                    {/* Header bar of preview with page switcher */}
                    <div
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginBottom: '14px',
                        flexWrap: 'wrap',
                        gap: '10px'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <FileText size={17} color="#c59223" />
                        <span style={{ fontSize: '0.86rem', fontWeight: 700, color: '#2e332c' }}>
                          {currentPageObj.title}
                        </span>
                      </div>

                      {/* Multi-page switcher */}
                      {cert.pages.length > 1 && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span style={{ fontSize: '0.8rem', color: '#6e706e', fontWeight: 600 }}>
                            Page:
                          </span>
                          {cert.pages.map((p, pIdx) => (
                            <button
                              key={pIdx}
                              onClick={() => handlePageChange(cert.id, pIdx)}
                              style={{
                                width: '30px',
                                height: '30px',
                                borderRadius: '7px',
                                fontSize: '0.82rem',
                                fontWeight: 700,
                                backgroundColor: activePage === pIdx ? '#121512' : '#ffffff',
                                color: activePage === pIdx ? '#ffffff' : '#2e332c',
                                border: '1px solid rgba(0, 0, 0, 0.12)',
                                cursor: 'pointer',
                                transition: 'all 0.2s ease'
                              }}
                            >
                              {pIdx + 1}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Exact Certificate Document Sheet */}
                    <div
                      onClick={() => handleOpenModal(cert, activePage)}
                      style={{
                        width: '100%',
                        maxWidth: '500px',
                        backgroundColor: '#ffffff',
                        borderRadius: '10px',
                        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.1), 0 2px 6px rgba(0, 0, 0, 0.04)',
                        border: '1px solid rgba(0, 0, 0, 0.1)',
                        overflow: 'hidden',
                        cursor: 'pointer',
                        position: 'relative'
                      }}
                      className="cert-doc-sheet"
                      title="Click to view full screen"
                    >
                      <img
                        src={currentPageObj.imageUrl}
                        alt={`${cert.title} - Page ${activePage + 1}`}
                        loading="lazy"
                        decoding="async"
                        style={{
                          width: '100%',
                          height: 'auto',
                          display: 'block'
                        }}
                      />

                      {/* Hover Overlay */}
                      <div
                        className="cert-sheet-hover-overlay"
                        style={{
                          position: 'absolute',
                          inset: 0,
                          backgroundColor: 'rgba(18, 21, 18, 0.65)',
                          backdropFilter: 'blur(3px)',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          color: '#ffffff',
                          opacity: 0,
                          transition: 'opacity 0.2s ease',
                          gap: '8px'
                        }}
                      >
                        <div
                          style={{
                            width: '50px',
                            height: '50px',
                            borderRadius: '50%',
                            backgroundColor: '#c59223',
                            color: '#ffffff',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center'
                          }}
                        >
                          <ZoomIn size={24} />
                        </div>
                        <span style={{ fontSize: '0.92rem', fontWeight: 700 }}>
                          Click to Expand
                        </span>
                      </div>
                    </div>

                    {/* Bottom Indicator */}
                    <div
                      style={{
                        width: '100%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: '16px',
                        paddingTop: '12px',
                        borderTop: '1px solid rgba(0, 0, 0, 0.08)'
                      }}
                    >
                      <div style={{ fontSize: '0.82rem', color: '#656865', fontWeight: 600 }}>
                        Page {activePage + 1} of {cert.pages.length}
                      </div>

                      <button
                        onClick={() => handleOpenModal(cert, activePage)}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '5px',
                          fontSize: '0.82rem',
                          fontWeight: 700,
                          color: '#121512',
                          backgroundColor: '#ffffff',
                          padding: '6px 12px',
                          borderRadius: '8px',
                          border: '1px solid rgba(0, 0, 0, 0.1)',
                          cursor: 'pointer'
                        }}
                      >
                        <ZoomIn size={14} />
                        <span>Fullscreen</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. FULLSCREEN LIGHTBOX MODAL */}
      <AnimatePresence>
        {modalOpen && modalCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 9999,
              backgroundColor: 'rgba(10, 12, 10, 0.92)',
              backdropFilter: 'blur(16px)',
              WebkitBackdropFilter: 'blur(16px)',
              display: 'flex',
              flexDirection: 'column',
              padding: '16px'
            }}
          >
            {/* Modal Top Control Bar */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 14px',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                borderRadius: '14px',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#ffffff',
                marginBottom: '10px',
                flexWrap: 'wrap',
                gap: '8px'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: '180px' }}>
                <span style={{ fontWeight: 700, fontSize: 'clamp(0.88rem, 2vw, 1rem)', color: '#ffcb66' }}>
                  {modalCert.title}
                </span>
                <span style={{ fontSize: '0.80rem', color: 'rgba(255, 255, 255, 0.7)' }}>
                  (Page {modalPageIndex + 1}/{modalCert.pages.length})
                </span>
              </div>

              {/* Zoom & Action Controls */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <button
                  onClick={() => setZoomLevel(prev => Math.max(0.6, prev - 0.2))}
                  style={{
                    width: '34px',
                    height: '34px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.12)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    cursor: 'pointer'
                  }}
                  title="Zoom Out"
                >
                  <ZoomOut size={15} />
                </button>

                <button
                  onClick={() => setZoomLevel(1)}
                  style={{
                    padding: '0 10px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.12)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    gap: '4px'
                  }}
                  title="Reset Zoom"
                >
                  <RotateCcw size={13} />
                  <span>{Math.round(zoomLevel * 100)}%</span>
                </button>

                <button
                  onClick={() => setZoomLevel(prev => Math.min(2.5, prev + 0.2))}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.12)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    cursor: 'pointer'
                  }}
                  title="Zoom In"
                >
                  <ZoomIn size={16} />
                </button>

                <button
                  onClick={handleCloseModal}
                  style={{
                    width: '36px',
                    height: '36px',
                    borderRadius: '8px',
                    backgroundColor: 'rgba(255, 255, 255, 0.15)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    border: '1px solid rgba(255, 255, 255, 0.25)',
                    cursor: 'pointer',
                    marginLeft: '6px'
                  }}
                  title="Close (Esc)"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Modal Body: Zoomable Image */}
            <div
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                overflow: 'auto',
                position: 'relative',
                padding: '16px'
              }}
            >
              {/* Previous Page Arrow */}
              {modalCert.pages.length > 1 && (
                <button
                  onClick={() =>
                    setModalPageIndex(
                      prev => (prev - 1 + modalCert.pages.length) % modalCert.pages.length
                    )
                  }
                  style={{
                    position: 'absolute',
                    left: '20px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0, 0, 0, 0.65)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 10
                  }}
                  title="Previous Page"
                >
                  <ChevronLeft size={22} />
                </button>
              )}

              {/* Certificate Page Image */}
              <div
                style={{
                  transform: `scale(${zoomLevel})`,
                  transformOrigin: 'center center',
                  transition: 'transform 0.2s ease-out',
                  maxWidth: '820px',
                  boxShadow: '0 20px 60px rgba(0, 0, 0, 0.5)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  backgroundColor: '#ffffff'
                }}
              >
                <img
                  src={modalCert.pages[modalPageIndex].imageUrl}
                  alt={`${modalCert.title} - Page ${modalPageIndex + 1}`}
                  style={{
                    width: '100%',
                    height: 'auto',
                    display: 'block'
                  }}
                />
              </div>

              {/* Next Page Arrow */}
              {modalCert.pages.length > 1 && (
                <button
                  onClick={() =>
                    setModalPageIndex(prev => (prev + 1) % modalCert.pages.length)
                  }
                  style={{
                    position: 'absolute',
                    right: '20px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    width: '44px',
                    height: '44px',
                    borderRadius: '50%',
                    backgroundColor: 'rgba(0, 0, 0, 0.65)',
                    border: '1px solid rgba(255, 255, 255, 0.3)',
                    color: '#ffffff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 10
                  }}
                  title="Next Page"
                >
                  <ChevronRight size={22} />
                </button>
              )}
            </div>

            {/* Modal Bottom Multi-Page Bar */}
            {modalCert.pages.length > 1 && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  padding: '8px',
                  backgroundColor: 'rgba(0, 0, 0, 0.4)',
                  borderRadius: '10px',
                  alignSelf: 'center'
                }}
              >
                {modalCert.pages.map((p, pIdx) => (
                  <button
                    key={pIdx}
                    onClick={() => setModalPageIndex(pIdx)}
                    style={{
                      padding: '5px 12px',
                      borderRadius: '6px',
                      fontSize: '0.82rem',
                      fontWeight: 700,
                      backgroundColor: modalPageIndex === pIdx ? '#c59223' : 'rgba(255, 255, 255, 0.1)',
                      color: '#ffffff',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                      cursor: 'pointer'
                    }}
                  >
                    Page {pIdx + 1}
                  </button>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        .cert-card-grid {
          transition: all 0.3s ease;
        }
        .cert-card-grid:hover {
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.08);
        }
        .cert-doc-sheet:hover .cert-sheet-hover-overlay {
          opacity: 1 !important;
        }
        @media (max-width: 960px) {
          .cert-card-grid {
            grid-template-columns: 1fr !important;
          }
          .cert-info-column {
            border-right: none !important;
            border-bottom: 1px solid rgba(0, 0, 0, 0.08) !important;
            padding: 26px !important;
          }
          .cert-preview-column {
            padding: 22px !important;
          }
        }
      `}</style>
    </div>
  );
}
