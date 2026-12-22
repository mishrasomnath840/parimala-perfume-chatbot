import React, { useState } from 'react';
import { Heart, ShoppingBag, Star } from 'lucide-react';

export default function MostLovedScents({ onAddToCart }) {
  const [wishlistIds, setWishlistIds] = useState([]);

  const toggleWishlist = (id) => {
    setWishlistIds(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  const products = [
    {
      id: "woods-1",
      name: "WOODS FRAGRANCE",
      brand: "PARIMALA PRIVATE BLEND",
      notes: "Cedarwood, Vetiver, Sandalwood, Dry Amber",
      priceFull: 4499,
      priceDecant: 699,
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80",
      rating: 4.9,
      tag: "Best Seller"
    },
    {
      id: "tangerine-2",
      name: "TANGERINE FRAGRANCE",
      brand: "CITRUS ESSENCE",
      notes: "Mandarin, Bergamot, Neroli, White Musk",
      priceFull: 3299,
      priceDecant: 499,
      image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80",
      rating: 4.8,
      tag: "Fresh Summer"
    },
    {
      id: "mk-3",
      name: "MICHAEL KORS ELEGANCE",
      brand: "DESIGNER LUXURY",
      notes: "Tuberose, Orange Flower, Cashmere, Tonka",
      priceFull: 5899,
      priceDecant: 799,
      image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=600&q=80",
      rating: 5.0,
      tag: "Top Rated"
    }
  ];

  return (
    <section id="most-loved" className="section-pad" style={{ background: '#f7fbf8' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'left', marginBottom: '40px' }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 4vw, 3.8rem)',
            fontFamily: 'var(--font-heading)',
            color: '#143821',
            textTransform: 'uppercase',
            letterSpacing: '0.04em',
            lineHeight: 1.1
          }}>
            MOST LOVED SCENTS
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', maxWidth: '580px', marginTop: '8px' }}>
            Discover the top-selling perfumes in our exclusive collection. Explore the most popular scents of the year from PARIMALA decants and retail packs.
          </p>
        </div>

        {/* Product Cards Grid matching Image 2 Green Background cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '32px',
          position: 'relative'
        }}>
          {products.map((p) => (
            <div 
              key={p.id}
              className="hover-lift"
              style={{
                background: 'linear-gradient(180deg, #96c8a2 0%, #76ad84 100%)',
                borderRadius: '24px',
                padding: '24px',
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                boxShadow: '0 12px 30px rgba(45, 90, 60, 0.12)',
                border: '1px solid rgba(255,255,255,0.4)',
                minHeight: '440px'
              }}
            >
              {/* Top Icons */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', zIndex: 3 }}>
                <button
                  onClick={() => toggleWishlist(p.id)}
                  aria-label={wishlistIds.includes(p.id) ? `Remove ${p.name} from wishlist` : `Add ${p.name} to wishlist`}
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.3)',
                    backdropFilter: 'blur(8px)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: wishlistIds.includes(p.id) ? '#dc2626' : '#143821'
                  }}>
                  <Heart size={18} fill={wishlistIds.includes(p.id) ? '#dc2626' : 'none'} />
                </button>

                <span style={{
                  background: '#143821',
                  color: '#ffffff',
                  fontSize: '0.7rem',
                  fontWeight: '700',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em'
                }}>
                  {p.tag}
                </span>
              </div>

              {/* Central Bottle Image */}
              <div style={{
                position: 'relative',
                height: '240px',
                margin: '16px 0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img 
                  src={p.image} 
                  alt={p.name}
                  style={{
                    maxHeight: '220px',
                    maxWidth: '100%',
                    objectFit: 'contain',
                    filter: 'drop-shadow(0 15px 20px rgba(0,0,0,0.2))',
                    transition: 'transform 0.4s ease'
                  }}
                />
              </div>

              {/* Product Info Footer */}
              <div style={{
                background: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(12px)',
                borderRadius: '16px',
                padding: '16px 20px',
                marginTop: 'auto'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '4px' }}>
                  <h3 style={{
                    fontSize: '1.05rem',
                    fontWeight: '700',
                    color: '#143821',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase'
                  }}>
                    {p.name}
                  </h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '2px', color: '#b8860b', fontSize: '0.8rem', fontWeight: '700' }}>
                    <Star size={14} fill="#b8860b" /> {p.rating}
                  </div>
                </div>

                <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                  {p.notes}
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--accent-green)', fontWeight: '700', display: 'block' }}>
                      Decant (10ml): ₹{p.priceDecant}
                    </span>
                    <span style={{ fontSize: '1.1rem', fontWeight: '800', color: '#143821' }}>
                      ₹{p.priceFull} <span style={{ fontSize: '0.75rem', fontWeight: '400', color: '#666' }}>Full Bottle</span>
                    </span>
                  </div>

                  <button 
                    onClick={() => onAddToCart(p)}
                    style={{
                      background: '#143821',
                      color: '#ffffff',
                      padding: '10px 16px',
                      borderRadius: '12px',
                      fontSize: '0.8rem',
                      fontWeight: '700',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px'
                    }}>
                    <ShoppingBag size={14} /> Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
