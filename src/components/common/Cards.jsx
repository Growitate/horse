import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock, MapPin, Calendar, Check, Star, Shield, ChevronRight } from 'lucide-react';

// --- HORSE CARD ---
export function HorseCard({ horse }) {
  return (
    <div
      className="card-dark"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        backgroundColor: '#ffffff'
      }}
    >
      <div className="img-zoom-container" style={{ height: '320px', width: '100%' }}>
        <img
          src={horse.image}
          alt={horse.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="lazy"
        />
        <div className="gradient-overlay" />
        
        {/* Top Badges */}
        <div
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            right: '16px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            zIndex: 2
          }}
        >
          <span
            style={{
              padding: '6px 14px',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(0, 0, 0, 0.08)',
              borderRadius: '9999px',
              fontSize: '0.8rem',
              fontWeight: '700',
              color: '#121512'
            }}
          >
            {horse.breed}
          </span>
          {horse.badge && (
            <span
              style={{
                padding: '6px 14px',
                backgroundColor: 'var(--accent-gold)',
                borderRadius: '9999px',
                fontSize: '0.78rem',
                fontWeight: '700',
                color: '#ffffff'
              }}
            >
              {horse.badge}
            </span>
          )}
        </div>

        {/* Bottom Horse Name inside Image */}
        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '20px',
            right: '20px',
            zIndex: 2
          }}
        >
          <h3 style={{ fontSize: '1.6rem', color: '#ffffff', marginBottom: '2px' }}>{horse.name}</h3>
          <p style={{ color: '#ffd980', fontSize: '0.88rem', fontWeight: '500' }}>
            {horse.subtitle}
          </p>
        </div>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '20px' }}>
          {horse.shortDescription}
        </p>

        {/* Specs Pill Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px',
            marginBottom: '24px',
            padding: '14px',
            backgroundColor: 'var(--bg-secondary)',
            borderRadius: '14px',
            border: '1px solid var(--border-subtle)'
          }}
        >
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Age</span>
            <span style={{ fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-main)' }}>{horse.age}</span>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Height</span>
            <span style={{ fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-main)' }}>{horse.height}</span>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Gender</span>
            <span style={{ fontSize: '0.88rem', fontWeight: '600', color: 'var(--text-main)' }}>{horse.gender}</span>
          </div>
          <div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'block' }}>Level</span>
            <span style={{ fontSize: '0.88rem', fontWeight: '600', color: 'var(--accent-gold)' }}>{horse.experienceLevel.split('&')[0]}</span>
          </div>
        </div>

        <Link
          to={`/our-horses/${horse.slug}`}
          className="btn-secondary"
          style={{ width: '100%', justifyContent: 'space-between', padding: '12px 20px' }}
        >
          <span>Meet {horse.name}</span>
          <ArrowUpRight size={16} />
        </Link>
      </div>
    </div>
  );
}

// --- LESSON CARD ---
export function LessonCard({ lesson, onBook }) {
  return (
    <div
      className="card-dark"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        backgroundColor: '#ffffff'
      }}
    >
      <div className="img-zoom-container" style={{ height: '240px', width: '100%' }}>
        <img
          src={lesson.image}
          alt={lesson.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="lazy"
        />
        <div className="gradient-overlay" />
        
        {/* Price Tag */}
        <div
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            padding: '8px 16px',
            backgroundColor: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(12px)',
            border: '1px solid var(--border-gold)',
            borderRadius: '9999px',
            color: 'var(--accent-gold)',
            fontWeight: '800',
            fontSize: '1rem',
            zIndex: 2,
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
          }}
        >
          {lesson.price} <span style={{ fontSize: '0.75rem', fontWeight: '500', color: '#5c645c' }}>/{lesson.period}</span>
        </div>

        {/* Level Tag */}
        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '16px',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <span
            style={{
              padding: '4px 12px',
              backgroundColor: 'var(--accent-olive)',
              borderRadius: '9999px',
              fontSize: '0.78rem',
              fontWeight: '600',
              color: '#ffffff'
            }}
          >
            {lesson.duration}
          </span>
          <span
            style={{
              padding: '4px 12px',
              backgroundColor: 'rgba(255, 255, 255, 0.9)',
              backdropFilter: 'blur(8px)',
              borderRadius: '9999px',
              fontSize: '0.78rem',
              fontWeight: '600',
              color: '#121512'
            }}
          >
            {lesson.category}
          </span>
        </div>
      </div>

      <div style={{ padding: '28px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <h3 style={{ fontSize: '1.45rem', marginBottom: '8px', color: 'var(--text-main)' }}>
            {lesson.title}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem', lineHeight: 1.6, marginBottom: '20px' }}>
            {lesson.shortDescription}
          </p>

          {/* Quick Perks */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px' }}>
            {lesson.curriculum.slice(0, 3).map((item, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                <Check size={15} color="var(--accent-gold)" style={{ marginTop: '3px', flexShrink: 0 }} />
                <span style={{ fontSize: '0.85rem', color: 'var(--text-main)' }}>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <Link
            to={`/lessons/${lesson.slug}`}
            className="btn-secondary"
            style={{ flex: 1, padding: '12px 16px', fontSize: '0.9rem' }}
          >
            <span>Details</span>
            <ArrowUpRight size={15} />
          </Link>
          <button
            onClick={() => onBook && onBook(lesson.title)}
            className="btn-primary"
            style={{ padding: '12px 20px', fontSize: '0.9rem' }}
          >
            <span>Book</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// --- SERVICE CARD ---
export function ServiceCard({ service }) {
  return (
    <Link
      to={`/services/${service.slug}`}
      className="card-dark"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        textDecoration: 'none',
        backgroundColor: '#ffffff'
      }}
    >
      <div className="img-zoom-container" style={{ height: '240px', width: '100%' }}>
        <img
          src={service.image}
          alt={service.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="lazy"
        />
        <div className="gradient-overlay" />

        <div
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            width: '42px',
            height: '42px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.9rem',
            fontWeight: '800',
            color: 'var(--accent-gold)',
            zIndex: 2,
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
          }}
        >
          {service.num}
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            right: '16px',
            zIndex: 2
          }}
        >
          <div
            className="btn-circle"
            style={{ width: '40px', height: '40px' }}
          >
            <ArrowUpRight size={18} />
          </div>
        </div>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <span style={{ fontSize: '0.8rem', color: 'var(--accent-gold)', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {service.badge}
          </span>
          <h3 style={{ fontSize: '1.35rem', margin: '6px 0 10px', color: 'var(--text-main)' }}>
            {service.title}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>
            {service.shortDescription}
          </p>
        </div>

        <div
          style={{
            marginTop: '20px',
            paddingTop: '16px',
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.85rem'
          }}
        >
          <span style={{ color: 'var(--text-muted)' }}>Pricing</span>
          <span style={{ color: 'var(--text-main)', fontWeight: '700' }}>{service.price}</span>
        </div>
      </div>
    </Link>
  );
}

// --- STAFF CARD ---
export function StaffCard({ member, onContact }) {
  return (
    <div
      className="card-dark"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#ffffff'
      }}
    >
      <div className="img-zoom-container" style={{ height: '340px', width: '100%' }}>
        <img
          src={member.image}
          alt={member.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="lazy"
        />
        <div className="gradient-overlay" />

        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '20px',
            right: '20px',
            zIndex: 2,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: '12px'
          }}
        >
          <div>
            <h3 style={{ fontSize: '1.45rem', color: '#ffffff', marginBottom: '2px' }}>{member.name}</h3>
            <p style={{ color: '#ffd980', fontSize: '0.88rem', fontWeight: '500' }}>{member.role}</p>
          </div>
          {member.linkedin && (
            <a
              href={member.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title={`${member.name} on LinkedIn`}
              aria-label={`${member.name} on LinkedIn`}
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                backgroundColor: 'rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255, 255, 255, 0.35)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.25s ease',
                flexShrink: 0,
                textDecoration: 'none'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#0077b5';
                e.currentTarget.style.borderColor = '#0077b5';
                e.currentTarget.style.transform = 'scale(1.08)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.35)';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.45c-.9 0-1.63.73-1.63 1.63 0 .9.73 1.63 1.63 1.63.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.63-1.63-1.63z" />
              </svg>
            </a>
          )}
        </div>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '16px' }}>
          {member.bio}
        </p>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '14px',
            borderTop: '1px solid var(--border-subtle)'
          }}
        >
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>{member.experience}</span>
          <span style={{ color: 'var(--accent-gold)', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.88rem', fontWeight: '600' }}>
            {member.specialties?.[0] || 'Senior Coach'}
          </span>
        </div>
      </div>
    </div>
  );
}

// --- EVENT CARD ---
export function EventCard({ event, onRegister }) {
  return (
    <div
      className="card-dark"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#ffffff'
      }}
    >
      <div className="img-zoom-container" style={{ height: '220px', width: '100%' }}>
        <img
          src={event.image}
          alt={event.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="lazy"
        />
        <div className="gradient-overlay" />

        {/* Date Badge */}
        <div
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            padding: '6px 14px',
            backgroundColor: 'var(--accent-gold)',
            borderRadius: '9999px',
            color: '#ffffff',
            fontWeight: '700',
            fontSize: '0.82rem',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
        >
          <Calendar size={14} />
          <span>{event.date}</span>
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: '16px',
            left: '16px',
            zIndex: 2,
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            color: '#ffffff',
            fontSize: '0.82rem',
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            backdropFilter: 'blur(6px)',
            padding: '4px 10px',
            borderRadius: '6px'
          }}
        >
          <Clock size={13} />
          <span>{event.time}</span>
        </div>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)', fontSize: '0.82rem', marginBottom: '8px' }}>
            <MapPin size={13} color="var(--accent-gold)" />
            <span>{event.location}</span>
          </div>
          <h3 style={{ fontSize: '1.3rem', marginBottom: '10px', color: 'var(--text-main)' }}>
            {event.title}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6, marginBottom: '20px' }}>
            {event.shortDescription}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <Link
            to={`/events/${event.slug}`}
            className="btn-secondary"
            style={{ flex: 1, padding: '10px 14px', fontSize: '0.88rem' }}
          >
            <span>Event Info</span>
            <ArrowUpRight size={14} />
          </Link>
          <button
            onClick={() => onRegister && onRegister(event.title)}
            className="btn-primary"
            style={{ padding: '10px 18px', fontSize: '0.88rem' }}
          >
            <span>Tickets</span>
          </button>
        </div>
      </div>
    </div>
  );
}

// --- BLOG CARD ---
export function BlogCard({ post }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="card-dark"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        textDecoration: 'none',
        backgroundColor: '#ffffff'
      }}
    >
      <div className="img-zoom-container" style={{ height: '220px', width: '100%' }}>
        <img
          src={post.image}
          alt={post.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          loading="lazy"
        />
        <div className="gradient-overlay" />

        <div
          style={{
            position: 'absolute',
            top: '16px',
            left: '16px',
            padding: '5px 12px',
            backgroundColor: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(0, 0, 0, 0.08)',
            borderRadius: '9999px',
            color: 'var(--accent-gold)',
            fontWeight: '700',
            fontSize: '0.78rem',
            zIndex: 2
          }}
        >
          {post.category}
        </div>
      </div>

      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-muted)', fontSize: '0.8rem', marginBottom: '10px' }}>
            <span>{post.date}</span>
            <span>•</span>
            <span>{post.readTime}</span>
          </div>
          <h3 style={{ fontSize: '1.25rem', lineHeight: 1.3, marginBottom: '12px', color: 'var(--text-main)' }}>
            {post.title}
          </h3>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.88rem', lineHeight: 1.6 }}>
            {post.excerpt}
          </p>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: '20px',
            paddingTop: '16px',
            borderTop: '1px solid var(--border-subtle)'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src={post.authorImage}
              alt={post.author}
              style={{ width: '30px', height: '30px', borderRadius: '50%', objectFit: 'cover' }}
            />
            <span style={{ fontSize: '0.85rem', color: 'var(--text-main)', fontWeight: '600' }}>{post.author}</span>
          </div>
          <div className="btn-circle" style={{ width: '34px', height: '34px' }}>
            <ArrowUpRight size={15} />
          </div>
        </div>
      </div>
    </Link>
  );
}
