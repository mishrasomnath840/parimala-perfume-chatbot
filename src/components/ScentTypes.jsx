import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ScentTypes() {
  const [activeType, setActiveType] = useState('FLORAL');

  const scentCategories = [
    { name: 'FRESH', desc: 'Crisp aquatic notes, sea breeze, and clean linen accords.', img: 'https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=600&q=80' },
    { name: 'ORIENTAL', desc: 'Warm amber, exotic spices, vanilla, and opulent resins.', img: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80' },
    { name: 'EARTHY / WOODY', desc: 'Rich cedarwood, dark patchouli, vetiver root, and moss.', img: 'https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80' },
    { name: 'FLORAL', desc: 'Damask rose, white jasmine, gardenia, and sweet blossom.', img: 'https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=600&q=80' },
    { name: 'FRUITY / CITRUS', desc: 'Zesty bergamot, Sicilian lemon, juicy peach, and pear.', img: 'https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80' }
  ];

  const currentCat = scentCategories.find(c => c.name === activeType) || scentCategories[3];

  return (
    <section id="scent-types" className="section-pad" style={{
      background: 'linear-gradient(180deg, #eef7f1 0%, #dbeee0 100%)',
      position: 'relative'
    }}>
      <div className="scent-grid" style={{
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'grid',
        alignItems: 'center'
      }}>
        {/* Left Oval Frame matching Image 2 */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: '260px',
            height: '360px',
            borderRadius: '130px',
            background: 'linear-gradient(180deg, #6ba17a 0%, #3e6d4c 100%)',
            padding: '8px',
            boxShadow: '0 20px 40px rgba(20, 56, 33, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
          }}>
            <img 
              src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=600&q=80" 
              alt="Prada Green Fragrance" 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '120px'
              }}
            />
          </div>
        </div>

        {/* Center Category Selector matching Image 2 */}
        <div style={{ textAlign: 'center' }}>
          <p style={{
            fontSize: '0.85rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color: 'var(--accent-green)',
            fontWeight: '700',
            marginBottom: '16px'
          }}>
            SHOP BY SCENT TYPE
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', alignItems: 'center' }}>
            {scentCategories.map((cat) => {
              const isActive = cat.name === activeType;
              return (
                <button
                  key={cat.name}
                  onClick={() => setActiveType(cat.name)}
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: isActive ? '2.4rem' : '1.9rem',
                    color: isActive ? '#143821' : 'rgba(20, 56, 33, 0.5)',
                    fontWeight: isActive ? '700' : '400',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '12px',
                    cursor: 'pointer'
                  }}
                >
                  {isActive && <ArrowRight size={28} color="#143821" />}
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>

          <p style={{
            marginTop: '32px',
            fontSize: '0.9rem',
            color: 'var(--text-muted)',
            maxWidth: '380px',
            margin: '32px auto 0'
          }}>
            {currentCat.desc}
          </p>
        </div>

        {/* Right Oval Frame matching Image 2 */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{
            width: '260px',
            height: '360px',
            borderRadius: '130px',
            background: 'linear-gradient(180deg, #7cad8a 0%, #2f563b 100%)',
            padding: '8px',
            boxShadow: '0 20px 40px rgba(20, 56, 33, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden'
          }}>
            <img 
              src={currentCat.img} 
              alt={currentCat.name} 
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                borderRadius: '120px',
                transition: 'all 0.5s ease'
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
