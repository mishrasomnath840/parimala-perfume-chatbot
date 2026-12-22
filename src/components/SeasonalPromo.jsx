import React from 'react';
import { ArrowRight, Tag } from 'lucide-react';

export default function SeasonalPromo({ onAddToCart }) {
  return (
    <section id="seasonal" className="section-pad" style={{
      background: 'linear-gradient(135deg, #f7fbf8 0%, #e3f1e7 100%)'
    }}>
      <div className="seasonal-grid" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'grid',
        alignItems: 'center'
      }}>
        {/* Left Oval Artwork matching Image 2 */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: '380px',
            height: '460px',
            borderRadius: '190px',
            background: 'linear-gradient(180deg, #447754 0%, #173822 100%)',
            padding: '12px',
            boxShadow: '0 25px 50px rgba(20, 56, 33, 0.2)',
            position: 'relative',
            overflow: 'hidden'
          }}>
            <img 
              src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=800&q=80" 
              alt="Seasonal Unboxed Perfume" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '180px'
              }}
            />

            {/* Float Badge */}
            <div style={{
              position: 'absolute',
              top: '30px',
              right: '20px',
              background: '#ffffff',
              borderRadius: '50%',
              width: '80px',
              height: '80px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: '800',
              color: '#143821',
              boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
            }}>
              <span style={{ fontSize: '1.2rem', lineHeight: 1 }}>20%</span>
              <span style={{ fontSize: '0.65rem', textTransform: 'uppercase' }}>OFF</span>
            </div>
          </div>
        </div>

        {/* Right Offer Content matching Image 2 */}
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            color: 'var(--accent-green)',
            fontSize: '0.85rem',
            fontWeight: '700',
            letterSpacing: '0.15em',
            textTransform: 'uppercase',
            marginBottom: '16px'
          }}>
            <Tag size={16} /> SPECIAL SEASONAL DISCOUNT
          </div>

          <h2 style={{
            fontSize: 'clamp(2.8rem, 4.5vw, 4.2rem)',
            fontFamily: 'var(--font-heading)',
            color: '#143821',
            textTransform: 'uppercase',
            letterSpacing: '0.02em',
            lineHeight: 1.05,
            marginBottom: '24px'
          }}>
            GET 20% OFF IN<br />
            <span style={{ fontStyle: 'italic', fontWeight: '300' }}>SEASONAL PRODUCT.</span>
          </h2>

          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '1.25rem', fontWeight: '700', color: '#143821', letterSpacing: '0.05em' }}>
              PARIMALA SCENTS (UNBOXED)
            </h3>
            <p style={{ fontSize: '0.82rem', color: 'var(--accent-green)', fontWeight: '600', marginTop: '4px' }}>
              Item #4174372 <span style={{ color: '#10b981', marginLeft: '8px' }}>[In Stock at Delhi]</span>
            </p>
          </div>

          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', lineHeight: 1.7, maxWidth: '480px', marginBottom: '36px' }}>
            Discover top-selling perfumes in our exclusive unboxed & decant collection. Explore popular scents of the year tested for maximum longevity and sillage.
          </p>

          <button 
            onClick={() => onAddToCart({
              name: 'PARIMALA SCENTS (UNBOXED)',
              size: '10ml Seasonal Decant',
              priceFull: 3999,
              priceDecant: 599,
              image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80'
            })}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '16px 36px',
              borderRadius: 'var(--radius-pill)',
              background: '#143821',
              color: '#ffffff',
              fontSize: '0.9rem',
              fontWeight: '700',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              boxShadow: 'var(--shadow-md)'
            }}
            className="hover-lift"
          >
            <span>BUY NOW</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
