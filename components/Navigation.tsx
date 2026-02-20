// ================================================================
// components/Navigation.tsx
// Global sticky navigation — transparent over video, solid on scroll.
// ================================================================

'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 500,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1.2rem 3rem',
    direction: 'rtl',
    transition: 'background 0.5s ease, backdrop-filter 0.5s ease, box-shadow 0.5s ease',
    background: scrolled
      ? 'rgba(10,10,10,0.96)'
      : isHome
      ? 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, transparent 100%)'
      : 'rgba(10,10,10,0.92)',
    backdropFilter: scrolled || !isHome ? 'blur(12px)' : 'none',
    boxShadow: scrolled ? '0 1px 0 rgba(255,255,255,0.04)' : 'none',
  };

  const links = [
    { href: '/', label: 'الرئيسية' },
    { href: '/book', label: 'الرواية' },
    { href: '/sample', label: 'اقرأ عيّنة' },
    { href: '/author', label: 'عن الكاتبة' },
    { href: '/buy', label: 'اشترِ الآن', highlight: true },
  ];

  return (
    <nav style={navStyle} aria-label="التنقل الرئيسي">
      {/* Brand */}
      <Link
        href="/"
        style={{
          fontFamily: "'Amiri', serif",
          fontSize: 'clamp(0.88rem, 1.6vw, 1.05rem)',
          color: '#f2f2f2',
          letterSpacing: '0.1em',
          opacity: 0.9,
          transition: 'opacity 0.3s',
        }}
        onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '1'; }}
        onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.opacity = '0.9'; }}
      >
        في قلب الجحيم
      </Link>

      {/* Desktop Links */}
      <ul
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2rem',
          listStyle: 'none',
          margin: 0,
          padding: 0,
        }}
        className="nav-desktop"
      >
        {links.map(({ href, label, highlight }) => (
          <li key={href}>
            {highlight ? (
              <Link
                href={href}
                style={{
                  padding: '0.45rem 1.3rem',
                  background: 'rgba(92,15,15,0.75)',
                  border: '1px solid rgba(92,15,15,0.6)',
                  color: '#f2f2f2',
                  fontFamily: "'Noto Naskh Arabic', serif",
                  fontSize: '0.78rem',
                  letterSpacing: '0.1em',
                  transition: 'all 0.35s ease',
                  display: 'inline-block',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(139,26,26,0.9)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.background = 'rgba(92,15,15,0.75)'; }}
              >
                {label}
              </Link>
            ) : (
              <Link
                href={href}
                style={{
                  fontFamily: "'Noto Naskh Arabic', serif",
                  fontSize: '0.78rem',
                  letterSpacing: '0.1em',
                  color: pathname === href ? '#f2f2f2' : 'rgba(255,255,255,0.55)',
                  transition: 'color 0.3s',
                  borderBottom: pathname === href ? '1px solid rgba(92,15,15,0.6)' : '1px solid transparent',
                  paddingBottom: '2px',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#f2f2f2'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = pathname === href ? '#f2f2f2' : 'rgba(255,255,255,0.55)'; }}
              >
                {label}
              </Link>
            )}
          </li>
        ))}
      </ul>

      {/* Mobile hamburger */}
      <button
        className="nav-mobile-btn"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="القائمة"
        style={{
          display: 'none',
          flexDirection: 'column',
          gap: '5px',
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '4px',
        }}
      >
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block', width: '22px', height: '1px',
            background: '#f2f2f2',
            transition: 'opacity 0.3s',
            opacity: 0.7,
          }} />
        ))}
      </button>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          background: 'rgba(8,8,8,0.98)',
          zIndex: 490,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '2.5rem',
          direction: 'rtl',
        }}>
          <button
            onClick={() => setMenuOpen(false)}
            style={{
              position: 'absolute', top: '1.5rem', left: '1.5rem',
              color: '#f2f2f2', fontSize: '1.5rem', background: 'none',
              border: 'none', cursor: 'pointer', opacity: 0.6,
            }}
          >✕</button>
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              style={{
                fontFamily: "'Amiri', serif",
                fontSize: '1.5rem',
                color: '#f2f2f2',
                letterSpacing: '0.1em',
                opacity: 0.8,
              }}
            >
              {label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 720px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-btn { display: flex !important; }
          nav[aria-label="التنقل الرئيسي"] { padding: 1rem 1.5rem; }
        }
      `}</style>
    </nav>
  );
}
