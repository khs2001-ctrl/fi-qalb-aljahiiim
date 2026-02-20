// ================================================================
// components/Footer.tsx
// Dark minimal footer — appears on all inner pages (/book, /author, etc.)
// ================================================================

import Link from 'next/link';
import { SOCIAL_LINKS, PUBLISHER } from '@/lib/constants';

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid rgba(255,255,255,0.05)',
        padding: '2.5rem 3rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '1.2rem',
        direction: 'rtl',
        marginTop: '6rem',
      }}
    >
      {/* Publisher */}
      <p
        style={{
          fontFamily: "'Noto Naskh Arabic', serif",
          fontSize: '0.72rem',
          color: 'rgba(255,255,255,0.25)',
          letterSpacing: '0.18em',
        }}
      >
        {PUBLISHER}
      </p>

      {/* Social links */}
      <div style={{ display: 'flex', gap: '1.8rem', alignItems: 'center' }}>
        <a
          href={SOCIAL_LINKS.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          style={{
            color: 'rgba(255,255,255,0.2)',
            transition: 'color 0.3s',
            fontSize: '0.7rem',
            letterSpacing: '0.15em',
            fontFamily: 'monospace',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.55)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.2)'; }}
        >
          Instagram
        </a>

        <span style={{ color: 'rgba(255,255,255,0.08)', fontSize: '0.5rem' }}>◆</span>

        <a
          href={SOCIAL_LINKS.facebook}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Facebook"
          style={{
            color: 'rgba(255,255,255,0.2)',
            transition: 'color 0.3s',
            fontSize: '0.7rem',
            letterSpacing: '0.15em',
            fontFamily: 'monospace',
          }}
          onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.55)'; }}
          onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.2)'; }}
        >
          Facebook
        </a>
      </div>

      {/* Divider */}
      <div style={{ width: '1px', height: '20px', background: 'rgba(255,255,255,0.06)' }} />

      {/* Copyright */}
      <p
        style={{
          fontFamily: 'monospace',
          fontSize: '0.58rem',
          color: 'rgba(255,255,255,0.12)',
          letterSpacing: '0.2em',
          direction: 'ltr',
        }}
      >
        © {new Date().getFullYear()} في قلب الجحيم — All rights reserved
      </p>

      {/* Design credit */}
      <p
        style={{
          fontFamily: 'monospace',
          fontSize: '0.52rem',
          color: 'rgba(255,255,255,0.08)',
          letterSpacing: '0.15em',
          direction: 'ltr',
        }}
      >
        Designed by Khaled Hassan
      </p>
    </footer>
  );
}
