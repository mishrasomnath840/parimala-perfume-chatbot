import React, { useState } from 'react';
import { Search, ShoppingBag, Heart, FileText } from 'lucide-react';

export default function Header({ onOpenPolicies, cartCount = 0, onOpenChat, onOpenCart, onSearch }) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchKeyDown = (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      onSearch?.(searchQuery);
      setSearchQuery("");
    }
  };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 100, width: '100%' }}>
      {/* Top Announcement Bar */}
      <div className="announcement-bar" style={{
        background: 'linear-gradient(90deg, #0d2114 0%, #1c452b 50%, #0d2114 100%)',
        color: '#e8f3eb',
        fontSize: '0.82rem',
        padding: '8px 16px',
        textAlign: 'center',
        fontWeight: '500',
        letterSpacing: '0.05em',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px'
      }}>
        <span>✨ 100% Authentic Perfumes</span>
        <span>•</span>
        <span>Free Shipping Above ₹1,499</span>
        <span>•</span>
        <span>Yamuna Vihar, Delhi</span>
        <button 
          onClick={onOpenChat}
          style={{
            background: 'rgba(255,255,255,0.15)',
            border: '1px solid rgba(255,255,255,0.3)',
            borderRadius: '12px',
            color: '#fff',
            fontSize: '0.75rem',
            padding: '2px 10px',
            cursor: 'pointer',
            marginLeft: '8px'
          }}>
          Ask AI Support
        </button>
      </div>

      {/* Main Header Bar */}
      <div className="glass-panel header-inner" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 4px 20px rgba(0,0,0,0.04)'
      }}>
        {/* Brand Logo */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            fontFamily: 'var(--font-heading)',
            fontSize: '2rem',
            fontWeight: '700',
            letterSpacing: '0.12em',
            color: 'var(--bg-dark)',
            textTransform: 'uppercase'
          }}>
            PARIMALA
          </div>
          <span style={{
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            background: 'var(--accent-green)',
            color: '#fff',
            padding: '2px 6px',
            borderRadius: '4px',
            fontWeight: '700'
          }}>
            DELHI
          </span>
        </div>

        {/* Navigation Links */}
        <nav style={{
          display: 'flex',
          gap: '32px',
          fontSize: '0.9rem',
          fontWeight: '600',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--text-muted)'
        }} className="desktop-nav">
          <a href="#hero" style={{ color: 'var(--text-dark)' }}>Home</a>
          <a href="#most-loved">Scents</a>
          <a href="#scent-types">Categories</a>
          <a href="#daily-life">Decants</a>
          <a href="#seasonal">Seasonal</a>
          <button 
            onClick={onOpenPolicies} 
            style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--accent-green)', fontWeight: '700' }}>
            <FileText size={15} /> Policies
          </button>
        </nav>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <div className="header-search" style={{
            alignItems: 'center',
            background: '#edf4ef',
            borderRadius: '20px',
            padding: '6px 14px',
            border: '1px solid var(--border-light)'
          }}>
            <Search size={16} color="var(--text-muted)" />
            <input 
              type="text" 
              aria-label="Ask AI or search policies"
              placeholder="Ask shipping, returns, decants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearchKeyDown}
              style={{
                border: 'none',
                background: 'transparent',
                outline: 'none',
                fontSize: '0.82rem',
                marginLeft: '8px',
                width: '190px'
              }}
            />
          </div>

          <button style={{ position: 'relative', color: 'var(--text-dark)' }} title="Wishlist" aria-label="Wishlist">
            <Heart size={22} strokeWidth={1.8} />
          </button>

          {/* Cart Button */}
          <button 
            onClick={onOpenCart}
            aria-label="Open shopping cart"
            style={{ position: 'relative', color: 'var(--text-dark)', cursor: 'pointer' }} 
            title="View Cart Drawer"
          >
            <ShoppingBag size={22} strokeWidth={1.8} />
            {cartCount > 0 && (
              <span style={{
                position: 'absolute',
                top: '-6px',
                right: '-8px',
                background: 'var(--accent-green)',
                color: '#fff',
                borderRadius: '50%',
                width: '20px',
                height: '20px',
                fontSize: '0.72rem',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 2px 6px rgba(0,0,0,0.2)'
              }}>
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
