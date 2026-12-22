import React, { useState, useRef } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import TickerBar from './components/TickerBar';
import MostLovedScents from './components/MostLovedScents';
import ScentTypes from './components/ScentTypes';
import DailyLifeSlider from './components/DailyLifeSlider';
import SeasonalPromo from './components/SeasonalPromo';
import InstagramGrid from './components/InstagramGrid';
import PolicyModal from './components/PolicyModal';
import ChatbotWidget from './components/ChatbotWidget';
import CartDrawer from './components/CartDrawer';
import { searchKnowledgeBaseEnhanced } from './data/chatbotKnowledge';
import { Mail, Phone, MapPin } from 'lucide-react';

const WELCOME_MESSAGE = {
  id: 1,
  sender: 'bot',
  text: "👋 Welcome to PARIMALA (The Art of Fragrance)! I am your AI Customer Support Assistant.\n\nHow can I help you today? You can choose any common question below, calculate shipping fees, or ask about our perfumes and policies!",
  timestamp: 'Now'
};

export default function App() {
  const [isPoliciesOpen, setIsPoliciesOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [chatTab, setChatTab] = useState('chat');
  const [chatMessages, setChatMessages] = useState([WELCOME_MESSAGE]);
  const nextMsgIdRef = useRef(2);

  // Initial cart items
  const [cartItems, setCartItems] = useState([
    {
      id: "woods-1",
      name: "WOODS FRAGRANCE",
      size: "10ml Spray Decant",
      price: 699,
      quantity: 2,
      image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "mk-3",
      name: "MICHAEL KORS ELEGANCE",
      size: "10ml Spray Decant",
      price: 799,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?auto=format&fit=crop&w=300&q=80"
    },
    {
      id: "creed-decant",
      name: "CREED AVENTUS DECANTS",
      size: "5ml Pocket Decant",
      price: 1299,
      quantity: 1,
      image: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=300&q=80"
    }
  ]);

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existingIndex = prev.findIndex(item => item.name === product.name);
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: `${product.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${prev.length + 1}`,
          name: product.name,
          size: product.size || "10ml Spray Decant",
          price: Number(product.priceDecant || product.priceFull) || 699,
          quantity: 1,
          image: product.image || "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?auto=format&fit=crop&w=300&q=80"
        }
      ];
    });
    setIsCartOpen(true);
  };

  const handleSendChatMessage = (rawText) => {
    const text = (rawText ?? '').trim();
    if (!text) return;

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: nextMsgIdRef.current++,
      sender: 'user',
      text,
      timestamp: now
    };
    setChatMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      const responseText = searchKnowledgeBaseEnhanced(text);
      const botMsg = {
        id: nextMsgIdRef.current++,
        sender: 'bot',
        text: responseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages((prev) => [...prev, botMsg]);
    }, 300);
  };

  const handleClearChat = () => {
    setChatMessages([WELCOME_MESSAGE]);
  };

  const handleHeaderSearch = (query) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    setChatTab('chat');
    setIsChatOpen(true);
    handleSendChatMessage(trimmed);
  };

  const handleUpdateQuantity = (id, delta) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const handleRemoveItem = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-cream)' }}>
      {/* Navigation Header */}
      <Header 
        onOpenPolicies={() => setIsPoliciesOpen(true)}
        onOpenChat={() => setIsChatOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onSearch={handleHeaderSearch}
        cartCount={totalCartCount}
      />

      {/* Main Hero Section matching Image 1 */}
      <Hero onOpenChat={() => setIsChatOpen(true)} />

      {/* Ticker Bar Strip */}
      <TickerBar />

      {/* Most Loved Scents Section matching Image 2 */}
      <MostLovedScents onAddToCart={handleAddToCart} />

      {/* Shop By Scent Type Section matching Image 2 */}
      <ScentTypes />

      {/* Scent For Daily Life Slider matching Image 2 */}
      <DailyLifeSlider onAddToCart={handleAddToCart} />

      {/* 20% Off Seasonal Product Banner matching Image 2 */}
      <SeasonalPromo onAddToCart={handleAddToCart} />

      {/* Instagram Feed Grid matching Image 2 */}
      <InstagramGrid />

      {/* Footer Section */}
      <footer className="section-pad" style={{
        background: '#0d2114',
        color: '#e8f3eb',
        borderTop: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{
          maxWidth: '1280px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '40px'
        }}>
          <div>
            <h3 style={{
              fontFamily: 'var(--font-heading)',
              fontSize: '1.8rem',
              letterSpacing: '0.1em',
              marginBottom: '16px',
              color: '#ffffff'
            }}>
              PARIMALA
            </h3>
            <p style={{ fontSize: '0.85rem', color: '#a2b8aa', lineHeight: 1.6 }}>
              The Art of Fragrance. Offering 100% authentic luxury perfume decants and full-size bottles dispatched directly from Yamuna Vihar, Delhi, India.
            </p>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px', color: '#86efac' }}>
              CUSTOMER CARE
            </h4>
            <ul style={{ listStyle: 'none', fontSize: '0.85rem', color: '#a2b8aa', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <li><button onClick={() => setIsPoliciesOpen(true)} style={{ color: '#a2b8aa', border: 'none', background: 'none', cursor: 'pointer' }}>Refund & Replacement Policy</button></li>
              <li><button onClick={() => setIsPoliciesOpen(true)} style={{ color: '#a2b8aa', border: 'none', background: 'none', cursor: 'pointer' }}>Shipping Rates & Zones</button></li>
              <li><button onClick={() => setIsPoliciesOpen(true)} style={{ color: '#a2b8aa', border: 'none', background: 'none', cursor: 'pointer' }}>Privacy Policy</button></li>
              <li><button onClick={() => setIsPoliciesOpen(true)} style={{ color: '#a2b8aa', border: 'none', background: 'none', cursor: 'pointer' }}>Terms of Service</button></li>
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '0.9rem', letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '16px', color: '#86efac' }}>
              STORE LOCATION
            </h4>
            <div style={{ fontSize: '0.85rem', color: '#a2b8aa', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><MapPin size={16} /> Yamuna Vihar, Delhi, India</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Mail size={16} /> support@parimala.com</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><Phone size={16} /> +91-00000-00000 (Demo)</div>
            </div>
          </div>
        </div>

        <div style={{
          maxWidth: '1280px',
          margin: '40px auto 0',
          paddingTop: '20px',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          textAlign: 'center',
          fontSize: '0.78rem',
          color: '#769280'
        }}>
          © 2026 PARIMALA - The Art of Fragrance. Yamuna Vihar, Delhi. All Rights Reserved.
        </div>
      </footer>

      {/* Floating Chat Trigger Button matching Image 2 */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: 'var(--accent-green)',
            color: '#ffffff',
            padding: '14px 24px',
            borderRadius: 'var(--radius-pill)',
            fontWeight: '700',
            fontSize: '0.9rem',
            letterSpacing: '0.08em',
            boxShadow: 'var(--shadow-glow)',
            zIndex: 999,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer',
            border: '1px solid rgba(255,255,255,0.3)'
          }}
          className="hover-lift pulse-badge"
        >
          <span style={{
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: '#10b981'
          }} />
          💬 Ask Scent AI
        </button>
      )}

      {/* Interactive Cart Drawer */}
      <CartDrawer 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onOpenPolicies={() => {
          setIsCartOpen(false);
          setIsPoliciesOpen(true);
        }}
      />

      {/* AI Chatbot Widget */}
      <ChatbotWidget 
        isOpen={isChatOpen} 
        onClose={() => setIsChatOpen(false)}
        activeTab={chatTab}
        onTabChange={setChatTab}
        messages={chatMessages}
        onSendMessage={handleSendChatMessage}
        onClearChat={handleClearChat}
      />

      {/* Full Legal Policies Modal */}
      <PolicyModal 
        isOpen={isPoliciesOpen} 
        onClose={() => setIsPoliciesOpen(false)} 
      />
    </div>
  );
}
