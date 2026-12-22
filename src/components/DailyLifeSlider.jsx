import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function DailyLifeSlider({ onAddToCart }) {
  const [slideIndex, setSlideIndex] = useState(0);

  const items = [
    {
      name: "CREED AVENTUS DECANTS",
      subtitle: "Pineapple, Birch, Musk, Bergamot",
      price: "₹1,299",
      priceDecant: 1299,
      size: "5ml Pocket Decant",
      rating: 5,
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "PARIMALA GREEN ELEGANCE",
      subtitle: "Fresh Mint, Tonka Bean, Vanilla",
      price: "₹2,199",
      priceDecant: 2199,
      size: "10ml Spray Decant",
      rating: 5,
      image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "SPECIAL SCENT NO. 5",
      subtitle: "Ylang Ylang, Rose, Jasmine, Iris",
      price: "₹1,899",
      priceDecant: 1899,
      size: "10ml Spray Decant",
      rating: 5,
      image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=600&q=80"
    },
    {
      name: "BLEU DE CHANEL EDITION",
      subtitle: "Grapefruit, Lemon, Mint, Pink Pepper",
      price: "₹1,499",
      priceDecant: 1499,
      size: "10ml Spray Decant",
      rating: 5,
      image: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=600&q=80"
    }
  ];

  const orderedItems = [
    ...items.slice(slideIndex),
    ...items.slice(0, slideIndex)
  ];

  const handleNext = () => {
    setSlideIndex((prev) => (prev + 1) % items.length);
  };

  const handlePrev = () => {
    setSlideIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  return (
    <section id="daily-life" className="section-pad" style={{ background: '#f4faf6' }}>
      <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '48px' }}>
          <h2 style={{
            fontSize: 'clamp(2.5rem, 4vw, 3.8rem)',
            fontFamily: 'var(--font-heading)',
            color: '#143821',
            textTransform: 'uppercase',
            letterSpacing: '0.04em'
          }}>
            SCENT FOR DAILY LIFE
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '8px auto 0' }}>
            Explore the top-selling perfumes in our exclusive collection. Handpicked decants designed for effortless everyday wear.
          </p>
        </div>

        {/* Carousel Grid matching Image 2 */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '24px',
          marginBottom: '32px'
        }}>
          {orderedItems.map((item) => (
            <div 
              key={item.name}
              className="hover-lift"
              style={{
                background: '#ffffff',
                borderRadius: '20px',
                padding: '20px',
                border: '1px solid rgba(45, 90, 60, 0.12)',
                boxShadow: '0 8px 24px rgba(0,0,0,0.04)'
              }}
            >
              <div style={{
                height: '240px',
                borderRadius: '14px',
                background: 'linear-gradient(180deg, #98caa3 0%, #639b71 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: '16px',
                overflow: 'hidden'
              }}>
                <img 
                  src={item.image} 
                  alt={item.name}
                  style={{ maxHeight: '190px', objectFit: 'contain' }}
                />
              </div>

              <div style={{ display: 'flex', gap: '2px', color: '#eab308', marginBottom: '8px' }}>
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} size={14} fill="#eab308" />
                ))}
              </div>

              <h3 style={{ fontSize: '1rem', fontWeight: '700', color: '#143821', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                {item.name}
              </h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                {item.subtitle}
              </p>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '1.15rem', fontWeight: '800', color: '#143821' }}>
                  {item.price}
                </span>

                <button 
                  onClick={() => onAddToCart(item)}
                  style={{
                    background: '#143821',
                    color: '#fff',
                    padding: '8px 16px',
                    borderRadius: '12px',
                    fontSize: '0.78rem',
                    fontWeight: '700'
                  }}>
                  SELECT DECANTS
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Slider Controls matching Image 2 */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '16px' }}>
          <div style={{ flex: 1, height: '3px', background: '#d5e7db', borderRadius: '2px', position: 'relative' }}>
            <div style={{
              width: '30%',
              height: '100%',
              background: '#143821',
              borderRadius: '2px',
              transition: 'all 0.3s ease',
              marginLeft: `${slideIndex * 25}%`
            }} />
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            <button 
              onClick={handlePrev}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                border: '1px solid #143821',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#143821'
              }}>
              <ChevronLeft size={20} />
            </button>
            <button 
              onClick={handleNext}
              style={{
                width: '42px',
                height: '42px',
                borderRadius: '50%',
                background: '#143821',
                color: '#ffffff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
