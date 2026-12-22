import React, { useState } from 'react';
import { Play, Sparkles } from 'lucide-react';

export default function Hero({ onOpenChat }) {
  const [showVideoModal, setShowVideoModal] = useState(false);

  return (
    <section id="hero" className="section-pad" style={{
      position: 'relative',
      minHeight: '85vh',
      background: 'linear-gradient(135deg, #f7fbf8 0%, #e8f3ec 60%, #d5e9dd 100%)',
      display: 'flex',
      alignItems: 'center',
      overflow: 'hidden'
    }}>
      {/* Background Ambient Glow */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '25%',
        width: '450px',
        height: '450px',
        background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, rgba(255,255,255,0) 70%)',
        borderRadius: '50%',
        pointerEvents: 'none'
      }} />

      <div className="hero-grid" style={{
        width: '100%',
        maxWidth: '1280px',
        margin: '0 auto',
        display: 'grid',
        alignItems: 'center',
        position: 'relative',
        zIndex: 2
      }}>
        {/* Left Column Content */}
        <div>
          <div style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            background: 'rgba(45, 90, 60, 0.08)',
            border: '1px solid rgba(45, 90, 60, 0.2)',
            padding: '6px 16px',
            borderRadius: '20px',
            fontSize: '0.85rem',
            fontWeight: '600',
            color: 'var(--accent-green)',
            marginBottom: '24px'
          }}>
            <Sparkles size={16} /> PARIMALA LUXURY FRAGRANCE COLLECTION
          </div>

          <h1 style={{
            fontSize: 'clamp(3.5rem, 6vw, 5.5rem)',
            lineHeight: 1.02,
            fontFamily: 'var(--font-heading)',
            color: '#143821',
            textTransform: 'uppercase',
            letterSpacing: '0.02em',
            marginBottom: '24px'
          }}>
            SCENT FOR<br />
            <span style={{ fontWeight: '300', fontStyle: 'italic' }}>DAILY LIFE</span>
          </h1>

          <p style={{
            fontSize: '1.05rem',
            color: 'var(--text-muted)',
            maxWidth: '460px',
            lineHeight: 1.7,
            marginBottom: '36px'
          }}>
            A fragrance is a smell, usually a pleasant or sweet smell. Often perfumes are called fragrances. Experience 100% authentic designer fragrances and handcrafted decants carefully curated for your daily signature trail.
          </p>

          {/* Action Button */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginBottom: '48px' }}>
            <a 
              href="#most-loved"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px 36px',
                borderRadius: 'var(--radius-pill)',
                border: '2px solid #143821',
                color: '#143821',
                fontSize: '0.9rem',
                fontWeight: '700',
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease',
                background: 'transparent'
              }}
              className="hover-lift"
            >
              SHOP NOW
            </a>

            <button 
              onClick={onOpenChat}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '16px 28px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--accent-green)',
                color: '#ffffff',
                fontSize: '0.9rem',
                fontWeight: '600',
                boxShadow: 'var(--shadow-glow)'
              }}
              className="hover-lift pulse-badge"
            >
              <Sparkles size={16} /> ASK SCENT AI
            </button>
          </div>

          {/* Bottom Interactive Widgets matching Image 1 */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '40px' }}>
            {/* Circle Product Video Capsule */}
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div 
                onClick={() => setShowVideoModal(true)}
                style={{
                  width: '90px',
                  height: '110px',
                  borderRadius: '50px 50px 0 0',
                  background: 'linear-gradient(180deg, #163c24 0%, #0d2114 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  position: 'relative',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  border: '2px solid rgba(255,255,255,0.4)',
                  boxShadow: '0 8px 20px rgba(0,0,0,0.15)'
                }}
              >
                <img 
                  src="https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&w=300&q=80" 
                  alt="Organic Perfume" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.8 }}
                />
                <div style={{
                  position: 'absolute',
                  width: '34px',
                  height: '34px',
                  borderRadius: '50%',
                  background: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 10px rgba(0,0,0,0.2)'
                }}>
                  <Play size={14} fill="#143821" color="#143821" style={{ marginLeft: '2px' }} />
                </div>
              </div>

              {/* Organic Badge */}
              <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: '#ffffff',
                border: '1px solid var(--border-light)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                padding: '8px',
                fontSize: '0.65rem',
                fontWeight: '700',
                color: '#143821',
                lineHeight: 1.2,
                boxShadow: 'var(--shadow-sm)'
              }}>
                <span>Our Unique</span>
                <span>Product 100%</span>
                <span style={{ color: 'var(--accent-emerald)' }}>Organic</span>
              </div>
            </div>

            {/* Rating Widget */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <span style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '2.5rem',
                  fontWeight: '700',
                  color: '#143821',
                  lineHeight: 1
                }}>
                  4.9/5
                </span>

                {/* Customer Avatars */}
                <div style={{ display: 'flex', marginLeft: '6px' }}>
                  {['https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
                    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
                    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80'].map((src, i) => (
                    <img 
                      key={i}
                      src={src} 
                      alt="User avatar"
                      style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        border: '2px solid #fff',
                        marginLeft: i > 0 ? '-8px' : '0'
                      }}
                    />
                  ))}
                </div>
              </div>

              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', maxWidth: '200px', lineHeight: 1.3 }}>
                We understand that the way you smell can significantly impact your daily confidence.
              </p>
            </div>
          </div>
        </div>

        {/* Right Column Product Showcase Image */}
        <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>
          {/* Main Perfume Image Card */}
          <div style={{
            position: 'relative',
            width: '100%',
            maxWidth: '460px',
            borderRadius: '24px',
            overflow: 'hidden',
            boxShadow: '0 20px 50px rgba(13, 33, 20, 0.15)',
            border: '1px solid rgba(255,255,255,0.6)',
            background: '#ffffff'
          }}>
            <img 
              src="https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=800&q=80" 
              alt="Chanel N22 Perfume Bottle" 
              style={{
                width: '100%',
                height: '540px',
                objectFit: 'cover',
                display: 'block'
              }}
            />

            {/* Product Label Overlay matching Image 1 */}
            <div style={{
              position: 'absolute',
              bottom: '24px',
              left: '24px',
              right: '24px',
              background: 'rgba(255, 255, 255, 0.92)',
              backdropFilter: 'blur(12px)',
              borderRadius: '16px',
              padding: '16px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 8px 20px rgba(0,0,0,0.08)'
            }}>
              <div>
                <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--accent-green)', fontWeight: '700' }}>
                  PARIMALA N°22 PARIS
                </div>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', fontWeight: '600', color: '#143821' }}>
                  Chanel White Gardenia Edition
                </div>
              </div>

              <div style={{
                background: '#143821',
                color: '#ffffff',
                padding: '8px 14px',
                borderRadius: '20px',
                fontSize: '0.85rem',
                fontWeight: '700'
              }}>
                ₹1,499+
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal Simulation */}
      {showVideoModal && (
        <div 
          onClick={() => setShowVideoModal(false)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.8)',
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '20px'
          }}>
          <div style={{
            background: '#fff',
            borderRadius: '16px',
            padding: '24px',
            maxWidth: '500px',
            width: '100%',
            textAlign: 'center'
          }} onClick={e => e.stopPropagation()}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', color: '#143821', marginBottom: '12px' }}>
              PARIMALA Craftsmanship & Unboxing Standard
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
              Every decant at PARIMALA is hand-poured in sterile conditions from 100% authentic retail bottles. Always film your unboxing video upon delivery for instant claim verification!
            </p>
            <button 
              onClick={() => setShowVideoModal(false)}
              style={{
                background: '#143821',
                color: '#fff',
                padding: '10px 24px',
                borderRadius: '20px',
                fontWeight: '600'
              }}>
              Close Preview
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
