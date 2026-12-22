import React from 'react';

export default function TickerBar() {
  const items = [
    "SCENT OF ELEGANCE",
    "SIGNATURE SCENT",
    "AROMA INSPIRATION",
    "PARIMALA DECANTS",
    "100% AUTHENTIC GUARANTEE",
    "FAST DISPATCH FROM DELHI"
  ];

  return (
    <div style={{
      background: '#f1f8f3',
      borderTop: '1px solid rgba(45, 90, 60, 0.12)',
      borderBottom: '1px solid rgba(45, 90, 60, 0.12)',
      padding: '14px 0',
      overflow: 'hidden',
      whiteSpace: 'nowrap'
    }}>
      <div style={{
        display: 'inline-flex',
        gap: '40px',
        animation: 'ticker 25s linear infinite',
        fontSize: '0.95rem',
        fontWeight: '700',
        letterSpacing: '0.18em',
        color: '#163c24',
        textTransform: 'uppercase'
      }}>
        {items.concat(items).concat(items).map((item, idx) => (
          <span key={idx} style={{ display: 'inline-flex', alignItems: 'center', gap: '40px' }}>
            <span>{item}</span>
            <span style={{ color: 'var(--accent-gold)', fontSize: '0.8rem' }}>✕</span>
          </span>
        ))}
      </div>

      <style>{`
        @keyframes ticker {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
