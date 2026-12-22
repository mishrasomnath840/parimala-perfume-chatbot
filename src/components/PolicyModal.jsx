import React, { useState } from 'react';
import { X, ShieldCheck, Truck, Lock, FileText } from 'lucide-react';

export default function PolicyModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('refund');

  if (!isOpen) return null;

  return (
    <div 
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(13, 33, 20, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 1000,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '20px'
      }}
    >
      <div 
        onClick={e => e.stopPropagation()}
        style={{
          background: '#ffffff',
          borderRadius: '24px',
          width: '100%',
          maxWidth: '900px',
          maxHeight: '85vh',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          boxShadow: '0 25px 60px rgba(0,0,0,0.3)',
          border: '1px solid rgba(45, 90, 60, 0.2)'
        }}
      >
        {/* Modal Header */}
        <div style={{
          padding: '24px 32px',
          background: '#143821',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div>
            <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--text-gold)', fontWeight: '700' }}>
              OFFICIAL DOCUMENTATION
            </div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', fontWeight: '600', margin: 0 }}>
              PARIMALA Legal & Customer Policies
            </h2>
            <span style={{ fontSize: '0.75rem', opacity: 0.8 }}>Yamuna Vihar, Delhi, India • Last Updated: August 2026</span>
          </div>

          <button 
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: 'none',
              borderRadius: '50%',
              width: '40px',
              height: '40px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              cursor: 'pointer'
            }}>
            <X size={20} />
          </button>
        </div>

        {/* Tab Navigation Bar */}
        <div style={{
          display: 'flex',
          background: '#eef7f1',
          borderBottom: '1px solid rgba(45, 90, 60, 0.12)',
          padding: '0 24px',
          overflowX: 'auto'
        }}>
          {[
            { id: 'refund', label: 'Refund & Replacement', icon: ShieldCheck },
            { id: 'shipping', label: 'Shipping Policy', icon: Truck },
            { id: 'privacy', label: 'Privacy Policy', icon: Lock },
            { id: 'terms', label: 'Terms of Service', icon: FileText }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '16px 20px',
                  fontSize: '0.85rem',
                  fontWeight: isActive ? '700' : '500',
                  color: isActive ? '#143821' : 'var(--text-muted)',
                  borderBottom: isActive ? '3px solid #143821' : '3px solid transparent',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  cursor: 'pointer',
                  background: 'transparent',
                  flexShrink: 0,
                  whiteSpace: 'nowrap'
                }}
              >
                <Icon size={16} color={isActive ? '#143821' : 'var(--text-muted)'} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Modal Scrollable Body Content */}
        <div style={{
          padding: '32px',
          overflowY: 'auto',
          fontSize: '0.9rem',
          color: '#2a3b30',
          lineHeight: 1.7
        }}>
          {activeTab === 'refund' && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', color: '#143821', marginBottom: '12px' }}>
                PARIMALA Refund & Replacement Policy
              </h3>
              <p style={{ background: '#f0f7f2', padding: '14px 18px', borderRadius: '12px', borderLeft: '4px solid #143821', marginBottom: '20px' }}>
                <strong>Important Notice:</strong> Because perfumes and decants are personal-use products, PARIMALA generally does not accept returns or exchanges for change of mind. Continuous unedited unboxing video is mandatory for any claim.
              </p>

              <h4 style={{ color: '#143821', marginTop: '20px', marginBottom: '8px' }}>1. Returns and Replacements</h4>
              <p>A replacement request may be considered ONLY when the product is received Damaged, Broken, Leaking, Defective, or Unusable upon delivery.</p>
              <p>● Any request must be submitted within <strong>2 days of delivery</strong>.</p>
              <p>● Customer MUST provide a continuous and unedited video recording of the package being opened, clearly showing outer package condition and product received.</p>

              <h4 style={{ color: '#143821', marginTop: '20px', marginBottom: '8px' }}>2. Non-Returnable Conditions</h4>
              <p>● Products that have been opened, used, tested, or sprayed.</p>
              <p>● Products returned without original packaging or accessories.</p>
              <p>● Claims submitted without mandatory unboxing video or after 2 days.</p>

              <h4 style={{ color: '#143821', marginTop: '20px', marginBottom: '8px' }}>3. Order Cancellation</h4>
              <p>Orders may be cancelled before dispatch (subject to processing charges). Once dispatched, cancellation is no longer possible.</p>
            </div>
          )}

          {activeTab === 'shipping' && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', color: '#143821', marginBottom: '12px' }}>
                PARIMALA Shipping Policy
              </h3>
              <p style={{ marginBottom: '16px' }}>Orders are generally processed and dispatched within 2 to 3 working days from Yamuna Vihar, Delhi.</p>

              <h4 style={{ color: '#143821', marginTop: '20px', marginBottom: '8px' }}>Standard Shipping (Most Locations in India)</h4>
              <p>● Orders below ₹1,499: Shipping fee of <strong>₹99</strong></p>
              <p>● Orders of ₹1,499 or more: <strong>FREE Shipping</strong></p>

              <h4 style={{ color: '#143821', marginTop: '20px', marginBottom: '8px' }}>Special Shipping Zones</h4>
              <p><em>Andaman & Nicobar, Arunachal Pradesh, Assam, J&K, Kerala, Ladakh, Lakshadweep, Manipur, Meghalaya, Mizoram, Nagaland, Sikkim, Tripura:</em></p>
              <p>● Orders below ₹1,499: Shipping fee of <strong>₹159</strong></p>
              <p>● Orders of ₹1,499 or more: Shipping fee of <strong>₹59</strong></p>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', color: '#143821', marginBottom: '12px' }}>
                PARIMALA Privacy Policy
              </h3>
              <p>At PARIMALA (Yamuna Vihar, Delhi), we respect your privacy. We collect names, shipping addresses, emails, and phone numbers strictly for processing perfume orders and providing customer support.</p>
              <p style={{ marginTop: '12px' }}><strong>Payment Information:</strong> PARIMALA does NOT directly store complete payment card information. All transactions are handled by authorized payment providers.</p>
            </div>
          )}

          {activeTab === 'terms' && (
            <div>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.6rem', color: '#143821', marginBottom: '12px' }}>
                PARIMALA Terms of Service
              </h3>
              <p>By using the PARIMALA website or purchasing perfume decants / full bottles, you agree to these terms governed under the applicable laws of India. Location: Yamuna Vihar, Delhi, India.</p>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div style={{
          padding: '16px 32px',
          background: '#f7fbf8',
          borderTop: '1px solid rgba(45, 90, 60, 0.12)',
          display: 'flex',
          justifyContent: 'flex-end'
        }}>
          <button 
            onClick={onClose}
            style={{
              background: '#143821',
              color: '#ffffff',
              padding: '10px 24px',
              borderRadius: '20px',
              fontWeight: '600',
              cursor: 'pointer'
            }}>
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
