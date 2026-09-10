import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/siteData';

export default function Navbar({ onOpenContact }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navItems = [
    { label: 'Home', path: '/' },
    { label: 'About Us', path: '/about-us' },
    { label: 'Our Products', path: '/our-equipments' },
    { label: 'Certifications', path: '/certifications' },
    { label: 'Contact', path: '/contact-us' }
  ];

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: isScrolled ? '14px' : '20px',
          left: 0,
          right: 0,
          zIndex: 100,
          transition: 'all 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
          padding: '0 24px',
          display: 'flex',
          justifyContent: 'center',
          pointerEvents: 'none'
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: isScrolled ? '1200px' : '1380px',
            height: isScrolled ? '64px' : '70px',
            backgroundColor: isScrolled
              ? 'rgba(18, 21, 18, 0.88)'
              : isHome
              ? 'transparent'
              : 'rgba(18, 21, 18, 0.82)',
            backdropFilter: isScrolled || !isHome ? 'blur(20px)' : 'none',
            WebkitBackdropFilter: isScrolled || !isHome ? 'blur(20px)' : 'none',
            border: isScrolled
              ? '1px solid rgba(255, 255, 255, 0.12)'
              : !isHome
              ? '1px solid rgba(255, 255, 255, 0.08)'
              : '1px solid transparent',
            borderRadius: isScrolled ? '9999px' : '16px',
            boxShadow: isScrolled ? '0 16px 40px rgba(0, 0, 0, 0.2)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: isScrolled ? '0 14px 0 28px' : '0 20px',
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
              gap: '10px',
              textDecoration: 'none'
            }}
          >
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.2rem',
                fontWeight: '800',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#ffffff'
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
              gap: '36px'
            }}
            className="desktop-nav"
          >
            {navItems.map((item) => {
              const isActive =
                item.path === '/'
                  ? location.pathname === '/'
                  : location.pathname.startsWith(item.path);

              return (
                <Link
                  key={item.path}
                  to={item.path}
                  style={{
                    fontSize: '0.95rem',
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => onOpenContact && onOpenContact('General Inquiry')}
              className="desktop-cta"
              style={{
                height: '42px',
                padding: '0 24px',
                fontSize: '0.92rem',
                fontWeight: '600',
                color: '#ffffff',
                backgroundColor: 'rgba(255, 255, 255, 0.12)',
                backdropFilter: 'blur(12px)',
                WebkitBackdropFilter: 'blur(12px)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                borderRadius: '9999px',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                cursor: 'pointer',
                transition: 'all 0.25s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.22)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.45)';
                e.currentTarget.style.transform = 'translateY(-1px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.12)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.25)';
                e.currentTarget.style.transform = 'translateY(0)';
              }}
            >
              <span>Get a Quote</span>
              <ArrowUpRight size={16} />
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-toggle"
              aria-label="Toggle Navigation"
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.15)',
                border: '1px solid rgba(255, 255, 255, 0.25)',
                color: '#ffffff',
                display: 'none',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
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
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            style={{
              position: 'fixed',
              top: '86px',
              left: '20px',
              right: '20px',
              backgroundColor: 'rgba(18, 22, 18, 0.96)',
              backdropFilter: 'blur(30px)',
              WebkitBackdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              borderRadius: '24px',
              padding: '24px',
              zIndex: 99,
              boxShadow: '0 24px 60px rgba(0, 0, 0, 0.4)'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {navItems.map((page) => {
                const isActive =
                  page.path === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(page.path);

                return (
                  <Link
                    key={page.path}
                    to={page.path}
                    style={{
                      padding: '14px 18px',
                      borderRadius: '14px',
                      fontSize: '1.05rem',
                      fontWeight: isActive ? '700' : '500',
                      color: isActive ? '#ffcb66' : '#ffffff',
                      backgroundColor: isActive
                        ? 'rgba(255, 203, 102, 0.12)'
                        : 'rgba(255, 255, 255, 0.04)',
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
                style={{ width: '100%', marginTop: '8px', padding: '16px' }}
              >
                <span>Get a Quote</span>
                <ArrowUpRight size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 900px) {
          .desktop-nav { display: none !important; }
          .desktop-cta { display: none !important; }
          .mobile-toggle { display: flex !important; }
        }
      `}</style>
    </>
  );
}
