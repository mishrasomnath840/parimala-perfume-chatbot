import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { calculateShipping } from '../data/chatbotKnowledge';

export default function CartDrawer({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onOpenPolicies }) {
  const [selectedState, setSelectedState] = useState('Delhi');
  const [isCheckoutSuccess, setIsCheckoutSuccess] = useState(false);
  const [orderId, setOrderId] = useState('');

  if (!isOpen) return null;

  // Calculate totals
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shippingInfo = calculateShipping(selectedState, subtotal);
  const finalTotal = subtotal + shippingInfo.fee;
  const freeShippingNeeded = Math.max(0, 1499 - subtotal);
  const progressPercent = Math.min(100, (subtotal / 1499) * 100);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setOrderId(`#PAR-${Math.floor(100000 + Math.random() * 900000)}`);
    setIsCheckoutSuccess(true);
  };

  return (
    <div 
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(13, 33, 20, 0.7)',
        backdropFilter: 'blur(6px)',
        zIndex: 1100,
        display: 'flex',
        justifyContent: 'flex-end'
      }}
    >
      <div 
        onClick={e => e.stopPropagation()}
        style={{
          width: '460px',
          maxWidth: '100%',
          height: '100%',
          background: '#ffffff',
          boxShadow: '-10px 0 40px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column',
          animation: 'slideLeft 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
          position: 'relative'
        }}
      >
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          background: '#143821',
          color: '#ffffff',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: '1px solid rgba(255,255,255,0.1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingBag size={22} color="#86efac" />
            <div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: '600', margin: 0 }}>
                YOUR FRAGRANCE CART
              </h2>
              <span style={{ fontSize: '0.72rem', color: '#86efac' }}>
                {cartItems.reduce((acc, i) => acc + i.quantity, 0)} Items Selected
              </span>
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{
              background: 'rgba(255,255,255,0.15)',
              border: 'none',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              color: '#ffffff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
            <X size={18} />
          </button>
        </div>

        {/* Free Shipping Progress Meter */}
        <div style={{
          background: '#eef7f1',
          padding: '12px 24px',
          borderBottom: '1px solid rgba(45,90,60,0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.78rem', fontWeight: '600', color: '#143821', marginBottom: '6px' }}>
            <span>
              {freeShippingNeeded === 0 
                ? '✨ Congratulations! You unlocked FREE Shipping' 
                : `Add ₹${freeShippingNeeded} more for FREE Shipping`}
            </span>
            <span>{Math.round(progressPercent)}%</span>
          </div>

          <div style={{ height: '6px', background: '#d4e9dc', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{
              width: `${progressPercent}%`,
              height: '100%',
              background: '#10b981',
              transition: 'width 0.4s ease'
            }} />
          </div>
        </div>

        {/* Main Cart Items List */}
        {!isCheckoutSuccess ? (
          <>
            <div style={{
              flex: 1,
              padding: '20px 24px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '16px'
            }}>
              {cartItems.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--text-muted)' }}>
                  <ShoppingBag size={48} color="#a3c4b0" style={{ margin: '0 auto 16px', display: 'block' }} />
                  <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', color: '#143821' }}>Your cart is empty</h3>
                  <p style={{ fontSize: '0.85rem', marginTop: '6px' }}>Explore our authentic perfumes and 10ml decants to get started!</p>
                </div>
              ) : (
                cartItems.map((item) => (
                  <div 
                    key={item.id}
                    style={{
                      display: 'flex',
                      gap: '14px',
                      padding: '14px',
                      background: '#f9fbf9',
                      borderRadius: '16px',
                      border: '1px solid rgba(45,90,60,0.12)',
                      position: 'relative'
                    }}
                  >
                    <img 
                      src={item.image || "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=200&q=80"} 
                      alt={item.name} 
                      style={{
                        width: '70px',
                        height: '70px',
                        borderRadius: '12px',
                        objectFit: 'cover',
                        background: '#eef7f1'
                      }}
                    />

                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                        <h4 style={{ fontSize: '0.9rem', fontWeight: '700', color: '#143821', textTransform: 'uppercase' }}>
                          {item.name}
                        </h4>
                        <button 
                          onClick={() => onRemoveItem(item.id)}
                          style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', padding: '2px' }}>
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div style={{ fontSize: '0.75rem', color: 'var(--accent-green)', fontWeight: '600', margin: '2px 0 8px' }}>
                        {item.size || '10ml Spray Decant'}
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        {/* Quantity controls */}
                        <div style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          background: '#ffffff',
                          border: '1px solid rgba(45,90,60,0.2)',
                          borderRadius: '16px',
                          padding: '2px 8px'
                        }}>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, -1)}
                            style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#143821' }}>
                            <Minus size={12} />
                          </button>
                          <span style={{ fontSize: '0.82rem', fontWeight: '700', minWidth: '16px', textAlign: 'center' }}>
                            {item.quantity}
                          </span>
                          <button 
                            onClick={() => onUpdateQuantity(item.id, 1)}
                            style={{ border: 'none', background: 'none', cursor: 'pointer', color: '#143821' }}>
                            <Plus size={12} />
                          </button>
                        </div>

                        <span style={{ fontSize: '1rem', fontWeight: '800', color: '#143821' }}>
                          ₹{item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cartItems.length > 0 && (
              <div style={{
                padding: '20px 24px',
                background: '#ffffff',
                borderTop: '1px solid rgba(45, 90, 60, 0.12)',
                boxShadow: '0 -4px 20px rgba(0,0,0,0.04)'
              }}>
                {/* State selector for shipping */}
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  marginBottom: '12px',
                  fontSize: '0.8rem',
                  color: '#143821'
                }}>
                  <span style={{ fontWeight: '600' }}>Shipping Destination:</span>
                  <select 
                    value={selectedState} 
                    onChange={(e) => setSelectedState(e.target.value)}
                    style={{
                      padding: '4px 8px',
                      borderRadius: '8px',
                      border: '1px solid rgba(45,90,60,0.3)',
                      fontSize: '0.78rem',
                      fontWeight: '600',
                      outline: 'none'
                    }}
                  >
                    <option value="Delhi">Delhi / NCR</option>
                    <option value="Maharashtra">Maharashtra / Mumbai</option>
                    <option value="Karnataka">Karnataka / Bangalore</option>
                    <option value="Kerala">Kerala (Special Zone)</option>
                    <option value="Jammu & Kashmir">J&K (Special Zone)</option>
                    <option value="Assam">Assam / NE (Special Zone)</option>
                  </select>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                  <span>Subtotal</span>
                  <span>₹{subtotal}</span>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '12px' }}>
                  <span>Estimated Shipping ({shippingInfo.zoneType})</span>
                  <span style={{ color: shippingInfo.fee === 0 ? '#10b981' : '#143821', fontWeight: '700' }}>
                    {shippingInfo.fee === 0 ? 'FREE' : `₹${shippingInfo.fee}`}
                  </span>
                </div>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '1.25rem',
                  fontWeight: '800',
                  color: '#143821',
                  borderTop: '1px solid rgba(45,90,60,0.12)',
                  paddingTop: '12px',
                  marginBottom: '16px'
                }}>
                  <span>Total Amount</span>
                  <span>₹{finalTotal}</span>
                </div>

                <button 
                  onClick={handlePlaceOrder}
                  style={{
                    width: '100%',
                    padding: '16px',
                    borderRadius: 'var(--radius-pill)',
                    background: '#143821',
                    color: '#ffffff',
                    fontSize: '0.92rem',
                    fontWeight: '700',
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    boxShadow: 'var(--shadow-md)'
                  }}
                  className="hover-lift"
                >
                  <span>PROCEED TO CHECKOUT</span>
                  <ArrowRight size={18} />
                </button>

                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '6px',
                  fontSize: '0.72rem',
                  color: 'var(--text-muted)',
                  marginTop: '12px'
                }}>
                  <ShieldCheck size={14} color="#10b981" />
                  <span>
                    100% Authentic •{' '}
                    <button
                      type="button"
                      onClick={onOpenPolicies}
                      style={{ textDecoration: 'underline', color: '#143821', fontWeight: '600' }}
                    >
                      View Policies
                    </button>
                  </span>
                </div>
              </div>
            )}
          </>
        ) : (
          /* Order Confirmation View */
          <div style={{
            flex: 1,
            padding: '40px 24px',
            textAlign: 'center',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div style={{
              width: '70px',
              height: '70px',
              borderRadius: '50%',
              background: '#eef7f1',
              color: '#10b981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: '20px'
            }}>
              <CheckCircle2 size={40} />
            </div>

            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', color: '#143821', marginBottom: '8px' }}>
              Order Placed Successfully!
            </h3>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '340px', lineHeight: 1.6, marginBottom: '24px' }}>
              Thank you for ordering with PARIMALA (Yamuna Vihar, Delhi). Your order ID is <strong>{orderId}</strong>.
            </p>

            <div style={{
              background: '#f9fbf9',
              borderRadius: '16px',
              padding: '16px',
              width: '100%',
              textAlign: 'left',
              fontSize: '0.8rem',
              color: '#23382a',
              marginBottom: '24px',
              border: '1px solid rgba(45,90,60,0.12)'
            }}>
              <div style={{ fontWeight: '700', marginBottom: '6px', color: '#143821' }}>Order Summary:</div>
              <div>Dispatch Time: 2 to 3 Working Days</div>
              <div>Delivery Address: Yamuna Vihar, Delhi / {selectedState}</div>
              <div style={{ fontWeight: '700', marginTop: '6px', color: '#10b981' }}>Total Paid: ₹{finalTotal}</div>
            </div>

            <button 
              onClick={() => {
                setIsCheckoutSuccess(false);
                onClose();
              }}
              style={{
                background: '#143821',
                color: '#fff',
                padding: '12px 32px',
                borderRadius: '20px',
                fontWeight: '700',
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
