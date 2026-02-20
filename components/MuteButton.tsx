// ================================================================
// components/MuteButton.tsx
// Minimal circular mute/unmute button — fixed bottom-right.
// Shows waveform icon when active, slash icon when muted.
// ================================================================

'use client';

import { useState } from 'react';

interface MuteButtonProps {
  onToggle: () => boolean | void;
}

export default function MuteButton({ onToggle }: MuteButtonProps) {
  const [muted, setMuted] = useState(false);

  const handleClick = () => {
    const result = onToggle();
    if (typeof result === 'boolean') setMuted(result);
    else setMuted(prev => !prev);
  };

  return (
    <button
      onClick={handleClick}
      aria-label={muted ? 'تشغيل الصوت' : 'كتم الصوت'}
      style={{
        position: 'fixed',
        bottom: '2rem',
        left: '2rem', // left = right in RTL layout (bottom-right visually)
        zIndex: 500,
        width: '40px',
        height: '40px',
        borderRadius: '50%',
        background: 'rgba(255,255,255,0.05)',
        border: '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        transition: 'background 0.3s, border-color 0.3s',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.1)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.05)';
      }}
    >
      {muted ? (
        // Muted icon — speaker with x
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          <line x1="23" y1="9" x2="17" y2="15"/>
          <line x1="17" y1="9" x2="23" y2="15"/>
        </svg>
      ) : (
        // Sound icon — speaker with waves
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
          <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
          <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
        </svg>
      )}
    </button>
  );
}
