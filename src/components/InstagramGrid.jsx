import React from 'react';
import { Camera } from 'lucide-react';

export default function InstagramGrid() {
  const images = [
    "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80"
  ];

  return (
    <section className="section-pad" style={{ background: '#f7fbf8' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <h2 style={{
            fontSize: 'clamp(2.2rem, 3.5vw, 3.4rem)',
            fontFamily: 'var(--font-heading)',
            color: '#143821',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <Camera size={32} color="#143821" /> FOLLOW ON @PARIMALA
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>
            Join our fragrance community in Delhi & across India for daily decant deals and scent guides.
          </p>
        </div>

        {/* 5-Photo Grid matching Image 2 */}
        <div className="insta-grid" style={{
          display: 'grid'
        }}>
          <div style={{ gridColumn: 'span 1', borderRadius: '16px', overflow: 'hidden' }} className="hover-lift">
            <img src={images[0]} alt="PARIMALA bottle showcase 1" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div className="insta-featured hover-lift" style={{ borderRadius: '24px', overflow: 'hidden' }}>
            <img src={images[1]} alt="PARIMALA featured fragrance" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ gridColumn: 'span 1', borderRadius: '16px', overflow: 'hidden' }} className="hover-lift">
            <img src={images[2]} alt="PARIMALA bottle showcase 2" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ gridColumn: 'span 1', borderRadius: '16px', overflow: 'hidden' }} className="hover-lift">
            <img src={images[3]} alt="PARIMALA bottle showcase 3" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ gridColumn: 'span 1', borderRadius: '16px', overflow: 'hidden' }} className="hover-lift">
            <img src={images[4]} alt="PARIMALA bottle showcase 4" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </div>
    </section>
  );
}
