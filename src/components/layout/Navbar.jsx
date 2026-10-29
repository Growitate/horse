import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight, ChevronDown } from 'lucide-react';
import { siteConfig } from '../../data/siteData';

const productCategories = [
  { label: 'Horse Rugs & Blankets', path: '/our-equipments?category=Horse%20Rugs%20%26%20Blankets' },
  { label: 'Equestrian Bags', path: '/our-equipments?category=Equestrian%20Bags' },
  { label: 'Halters & Lead Ropes', path: '/our-equipments?category=Halters%20%26%20Lead%20Ropes' },
  { label: 'Saddle Pads', path: '/our-equipments?category=Saddle%20Pads' },
  { label: 'Horse Boots & Bandages', path: '/our-equipments?category=Horse%20Boots%20%26%20Bandages' },
  { label: 'Bridles', path: '/our-equipments?category=Bridles' },
  { label: 'Girths', path: '/our-equipments?category=Girths' },
  { label: 'Fly Mask & Horse Rubber Items', path: '/our-equipments?category=Fly%20Mask%20%26%20Horse%20Rubber%20Items' }
];

export default function Navbar({ onOpenContact }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(true);
  const [mobileRugsOpen, setMobileRugsOpen] = useState(false);
  const [rugsHovered, setRugsHovered] = useState(false);
  const dropdownTimeoutRef = useRef(null);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMouseEnter = () => {
    if (dropdownTimeoutRef.current) clearTimeout(dropdownTimeoutRef.current);
    setDropdownOpen(true);
  };

  const handleMouseLeave = () => {
    dropdownTimeoutRef.current = setTimeout(() => {
      setDropdownOpen(false);
    }, 180);
  };

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname, location.search]);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'Our Products', path: '/our-equipments' },
    { label: 'Certifications', path: '/certifications' },
    { label: 'Contact', path: '/contact-us' }
  ];

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: isScrolled ? '10px' : '16px',
          left: 0,
          right: 0,
          zIndex: 100,
          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          padding: '0 clamp(10px, 2.5vw, 24px)',
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none'
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: isScrolled ? '1200px' : '1380px',
            height: isScrolled ? '60px' : '68px',
            backgroundColor: isScrolled
              ? 'rgba(18, 21, 18, 0.92)'
              : isHome
                ? 'transparent'
                : 'rgba(18, 21, 18, 0.88)',
            backdropFilter: isScrolled || !isHome ? 'blur(20px)' : 'none',
            WebkitBackdropFilter: isScrolled || !isHome ? 'blur(20px)' : 'none',
            border: isScrolled
              ? '1px solid rgba(255, 255, 255, 0.14)'
              : !isHome
                ? '1px solid rgba(255, 255, 255, 0.1)'
                : '1px solid transparent',
            borderRadius: isScrolled ? '9999px' : '16px',
            boxShadow: isScrolled ? '0 16px 40px rgba(0, 0, 0, 0.25)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: isScrolled ? '0 clamp(10px, 2vw, 14px) 0 clamp(16px, 3vw, 28px)' : '0 clamp(12px, 2.5vw, 20px)',
            pointerEvents: 'auto',
            transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
        >
          {/* Logo */}
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              textDecoration: 'none'
            }}
          >
            <img
              src="/assets/vicron-logo-white.png"
              alt="Vicron Overseas Logo"
              style={{
                height: 'clamp(36px, 4.2vw, 44px)',
                width: 'clamp(36px, 4.2vw, 44px)',
                objectFit: 'contain',
                flexShrink: 0,
                filter: 'drop-shadow(0 2px 8px rgba(0, 0, 0, 0.6))'
              }}
            />
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: 'clamp(0.95rem, 3.5vw, 1.2rem)',
                fontWeight: '800',
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#ffffff',
                whiteSpace: 'nowrap'
              }}
            >
              VICRON OVERSEAS
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <nav
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 'clamp(20px, 2.5vw, 36px)'
            }}
            className="desktop-nav"
          >
            {navItems.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              if (item.path === '/our-equipments') {
                return (
                  <div
                    key={item.path}
                    style={{ position: 'relative' }}
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Link
                        to={item.path}
                        style={{
                          fontSize: '0.94rem',
                          fontWeight: isActive ? '700' : '500',
                          color: isActive ? '#ffcb66' : '#ffffff',
                          transition: 'color 0.2s ease',
                          textDecoration: 'none'
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.color = '#ffcb66')}
                        onMouseLeave={(e) =>
                          (e.currentTarget.style.color = isActive ? '#ffcb66' : '#ffffff')
                        }
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDropdownOpen(!dropdownOpen)}
                        aria-label="Toggle products dropdown"
                        style={{
                          background: 'none',
                          border: 'none',
                          padding: '2px',
                          display: 'flex',
                          alignItems: 'center',
                          cursor: 'pointer',
                          color: isActive ? '#ffcb66' : '#ffffff',
                          transition: 'transform 0.25s ease'
                        }}
                      >
                        <ChevronDown
                          size={14}
                          style={{
                            transform: dropdownOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform 0.25s ease'
                          }}
                        />
                      </button>
                    </div>

                    {/* Desktop Dropdown Menu matching category underline style */}
                    <AnimatePresence>
                      {dropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8, scale: 0.98 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: 0.18 }}
                          style={{
                            position: 'absolute',
                            top: 'calc(100% + 14px)',
                            left: '50%',
                            transform: 'translateX(-50%)',
                            minWidth: '220px',
                            backgroundColor: '#ffffff',
                            borderRadius: '14px',
                            boxShadow: '0 20px 48px rgba(0, 0, 0, 0.28)',
                            border: '1px solid rgba(0, 0, 0, 0.08)',
                            padding: '6px 0',
                            zIndex: 150,
                            overflow: 'visible'
                          }}
                        >
                          {productCategories.map((cat) => {
                            const isCatActive =
                              location.pathname === '/our-equipments' &&
                              location.search.includes(`category=${encodeURIComponent(cat.label)}`);

                            return (
                              <div
                                key={cat.label}
                                style={{ position: 'relative' }}
                                onMouseEnter={() => {
                                  if (cat.subcategories) setRugsHovered(true);
                                  else setRugsHovered(false);
                                }}
                              >
                                <Link
                                  to={cat.path}
                                  onClick={() => {
                                    setDropdownOpen(false);
                                    setRugsHovered(false);
                                  }}
                                  style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    padding: '13px 20px',
                                    fontSize: '0.94rem',
                                    fontWeight: isCatActive ? '700' : '500',
                                    color: isCatActive ? '#111111' : '#2e332c',
                                    backgroundColor: isCatActive ? '#f4f1ea' : 'transparent',
                                    textDecoration: 'none',
                                    borderBottom: '1px solid rgba(0, 0, 0, 0.14)',
                                    transition: 'background-color 0.2s ease, color 0.2s ease, padding-left 0.2s ease'
                                  }}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.backgroundColor = '#faf8f4';
                                    e.currentTarget.style.color = '#c59223';
                                    e.currentTarget.style.paddingLeft = '24px';
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.backgroundColor = isCatActive ? '#f4f1ea' : 'transparent';
                                    e.currentTarget.style.color = isCatActive ? '#111111' : '#2e332c';
                                    e.currentTarget.style.paddingLeft = '20px';
                                  }}
                                >
                                  <span>{cat.label}</span>
                                  {cat.subcategories && (
                                    <span style={{ fontSize: '0.78rem', color: '#c59223', fontWeight: '700' }}>
                                      ›
                                    </span>
                                  )}
                                </Link>

                                {/* Subcategories Flyout for Rugs */}
                                {cat.subcategories && rugsHovered && (
                                  <div
                                    style={{
                                      position: 'absolute',
                                      top: 0,
                                      left: 'calc(100% + 4px)',
                                      minWidth: '230px',
                                      backgroundColor: '#ffffff',
                                      borderRadius: '14px',
                                      boxShadow: '0 20px 48px rgba(0, 0, 0, 0.28)',
                                      border: '1px solid rgba(0, 0, 0, 0.08)',
                                      padding: '6px 0',
                                      zIndex: 160
                                    }}
                                    onMouseEnter={() => setRugsHovered(true)}
                                    onMouseLeave={() => setRugsHovered(false)}
                                  >
                                    <div
                                      style={{
                                        padding: '8px 16px 6px',
                                        fontSize: '0.72rem',
                                        fontWeight: '700',
                                        color: 'var(--accent-gold)',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.08em',
                                        borderBottom: '1px solid rgba(0, 0, 0, 0.06)'
                                      }}
                                    >
                                      Rugs Subcategories
                                    </div>
                                    {cat.subcategories.map((sub, i) => (
                                      <Link
                                        key={sub.label}
                                        to={sub.path}
                                        onClick={() => {
                                          setDropdownOpen(false);
                                          setRugsHovered(false);
                                        }}
                                        style={{
                                          display: 'flex',
                                          alignItems: 'center',
                                          gap: '8px',
                                          padding: '8px 16px',
                                          fontSize: '0.86rem',
                                          color: '#2e332c',
                                          textDecoration: 'none',
                                          borderBottom: '1px solid rgba(0, 0, 0, 0.05)',
                                          transition: 'all 0.18s ease'
                                        }}
                                        onMouseEnter={(e) => {
                                          e.currentTarget.style.backgroundColor = '#faf8f4';
                                          e.currentTarget.style.color = '#c59223';
                                          e.currentTarget.style.paddingLeft = '20px';
                                        }}
                                        onMouseLeave={(e) => {
                                          e.currentTarget.style.backgroundColor = 'transparent';
                                          e.currentTarget.style.color = '#2e332c';
                                          e.currentTarget.style.paddingLeft = '16px';
                                        }}
                                      >
                                        <span style={{ fontSize: '0.70rem', fontWeight: '700', color: '#c59223' }}>
                                          {String(i + 1).padStart(2, '0')}
                                        </span>
                                        <span>{sub.label}</span>
                                      </Link>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    fontSize: '0.94rem',
                    fontWeight: isActive ? '700' : '500',
                    color: isActive ? '#ffcb66' : '#ffffff',
                    transition: 'color 0.2s ease',
                    textDecoration: 'none',
                    position: 'relative'
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = '#ffcb66')}
                  onMouseLeave={(e) =>
                    (e.currentTarget.style.color = isActive ? '#ffcb66' : '#ffffff')
                  }
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Let's Talk Glass Pill Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <button
              onClick={() => onOpenContact && onOpenContact('General Inquiry')}
              className="desktop-cta"
              style={{
                height: '40px',
                padding: '0 20px',
                fontSize: '0.90rem',
                fontWeight: '600',
                color: '#ffffff',
                backgroundColor: 'rgba(255, 255, 255, 0.14)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                borderRadius: '9999px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                whiteSpace: 'nowrap'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.24)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.45)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.14)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span>Get a Quote</span>
              <ArrowUpRight size={15} />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-toggle"
              aria-label="Toggle Navigation"
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.16)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                color: '#ffffff',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              top: '76px',
              left: 'clamp(10px, 3vw, 20px)',
              right: 'clamp(10px, 3vw, 20px)',
              backgroundColor: 'rgba(18, 22, 18, 0.98)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.18)',
              borderRadius: '20px',
              padding: 'clamp(16px, 4vw, 24px)',
              zIndex: 99,
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.5)'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {navItems.map((page) => {
                const isActive =
                  page.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(page.path);

                if (page.path === '/our-equipments') {
                  return (
                    <div
                      key={page.path}
                      style={{
                        backgroundColor: isActive
                          ? 'rgba(255, 203, 102, 0.14)'
                          : 'rgba(255, 255, 255, 0.05)',
                        borderRadius: '12px',
                        overflow: 'hidden'
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '13px 16px'
                        }}
                      >
                        <Link
                          to={page.path}
                          onClick={() => setMobileMenuOpen(false)}
                          style={{
                            fontSize: '1rem',
                            fontWeight: isActive ? '700' : '500',
                            color: isActive ? '#ffcb66' : '#ffffff',
                            textDecoration: 'none',
                            flexGrow: 1
                          }}
                        >
                          {page.label}
                        </Link>
                        <button
                          type="button"
                          onClick={() => setMobileProductsOpen(!mobileProductsOpen)}
                          aria-label="Toggle categories"
                          style={{
                            background: 'none',
                            border: 'none',
                            color: isActive ? '#ffcb66' : '#ffffff',
                            padding: '4px',
                            cursor: 'pointer',
                            display: 'flex',
                            alignItems: 'center'
                          }}
                        >
                          <ChevronDown
                            size={18}
                            style={{
                              transform: mobileProductsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                              transition: 'transform 0.25s ease'
                            }}
                          />
                        </button>
                      </div>

                      {/* Sub-categories with underline style from screenshot */}
                      {mobileProductsOpen && (
                        <div
                          style={{
                            borderTop: '1px solid rgba(255, 255, 255, 0.08)',
                            backgroundColor: 'rgba(0, 0, 0, 0.22)'
                          }}
                        >
                          {productCategories.map((cat) => (
                            <div key={cat.label} style={{ borderBottom: '1px solid rgba(255, 255, 255, 0.1)' }}>
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingRight: '12px' }}>
                                <Link
                                  to={cat.path}
                                  onClick={() => setMobileMenuOpen(false)}
                                  style={{
                                    display: 'block',
                                    padding: '12px 20px 12px 28px',
                                    fontSize: '0.94rem',
                                    color: 'rgba(255, 255, 255, 0.88)',
                                    textDecoration: 'none',
                                    flexGrow: 1
                                  }}
                                >
                                  {cat.label}
                                </Link>
                                {cat.subcategories && (
                                  <button
                                    type="button"
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      setMobileRugsOpen(!mobileRugsOpen);
                                    }}
                                    style={{
                                      background: 'none',
                                      border: 'none',
                                      color: '#ffcb66',
                                      padding: '8px',
                                      cursor: 'pointer',
                                      display: 'flex',
                                      alignItems: 'center'
                                    }}
                                    aria-label="Toggle Rugs subcategories"
                                  >
                                    <ChevronDown
                                      size={16}
                                      style={{
                                        transform: mobileRugsOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                                        transition: 'transform 0.25s ease'
                                      }}
                                    />
                                  </button>
                                )}
                              </div>

                              {cat.subcategories && mobileRugsOpen && (
                                <div style={{ backgroundColor: 'rgba(0, 0, 0, 0.35)', padding: '4px 0 8px' }}>
                                  {cat.subcategories.map((sub, i) => (
                                    <Link
                                      key={sub.label}
                                      to={sub.path}
                                      onClick={() => setMobileMenuOpen(false)}
                                      style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '8px',
                                        padding: '9px 20px 9px 40px',
                                        fontSize: '0.86rem',
                                        color: 'rgba(255, 255, 255, 0.78)',
                                        textDecoration: 'none'
                                      }}
                                    >
                                      <span style={{ fontSize: '0.70rem', color: '#ffcb66', fontWeight: '700' }}>
                                        {String(i + 1).padStart(2, '0')}
                                      </span>
                                      <span>{sub.label}</span>
                                    </Link>
                                  ))}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <Link
                    key={page.path}
                    to={page.path}
                    onClick={() => setMobileMenuOpen(false)}
                    style={{
                      padding: '13px 16px',
                      borderRadius: '12px',
                      fontSize: '1rem',
                      fontWeight: isActive ? '700' : '500',
                      color: isActive ? '#ffcb66' : '#ffffff',
                      backgroundColor: isActive
                        ? 'rgba(255, 203, 102, 0.14)'
                        : 'rgba(255, 255, 255, 0.05)',
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      textDecoration: 'none'
                    }}
                  >
                    <span>{page.label}</span>
                    <ArrowUpRight size={16} opacity={0.7} />
                  </Link>
                );
              })}
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenContact && onOpenContact('General Inquiry');
                }}
                className="btn-primary"
                style={{ width: '100%', marginTop: '6px', padding: '14px' }}
              >
                <span>Get a Quote</span>
                <ArrowUpRight size={17} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 960px) {
          .desktop-nav { display: none !important; }
          .desktop-cta { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
      `}</style>
    </>
  );
}
