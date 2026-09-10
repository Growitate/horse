import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <div
      style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '140px 24px 80px',
        textAlign: 'center',
        backgroundColor: '#ffffff'
      }}
    >
      <div className="container" style={{ maxWidth: '640px' }}>
        <div
          style={{
            width: '80px',
            height: '80px',
            borderRadius: '50%',
            backgroundColor: 'rgba(197, 146, 35, 0.12)',
            border: '1px solid var(--border-gold)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent-gold)',
            margin: '0 auto 24px'
          }}
        >
          <Compass size={40} />
        </div>

        <span
          style={{
            fontSize: '5rem',
            fontWeight: '900',
            color: 'var(--accent-gold)',
            display: 'block',
            lineHeight: 1,
            marginBottom: '12px',
            fontFamily: 'var(--font-heading)'
          }}
        >
          404
        </span>

        <h1 style={{ fontSize: '2.4rem', marginBottom: '16px', color: 'var(--text-main)' }}>
          Looks Like You've Wandered Off Trail
        </h1>

        <p style={{ color: 'var(--text-muted)', fontSize: '1.05rem', lineHeight: 1.6, marginBottom: '36px' }}>
          The page you are looking for does not exist, has been removed, or is temporarily unavailable. Let's guide you back to the stables.
        </p>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
          <Link to="/" className="btn-primary" style={{ padding: '14px 28px', textDecoration: 'none' }}>
            <Home size={18} />
            <span>Return to Home</span>
          </Link>
          <Link to="/our-equipments" className="btn-secondary" style={{ padding: '14px 28px', backgroundColor: '#ffffff', textDecoration: 'none' }}>
            <span>Our Equipments</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
