import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Calculator, ShieldAlert, HelpCircle, RotateCcw } from 'lucide-react';
import { CHATBOT_INTENTS, calculateShipping } from '../data/chatbotKnowledge';

function renderFormattedLine(text) {
  const tokens = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**')) {
      return <strong key={idx}>{token.slice(2, -2)}</strong>;
    }
    if (token.startsWith('*') && token.endsWith('*')) {
      return <em key={idx}>{token.slice(1, -1)}</em>;
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

export default function ChatbotWidget({
  isOpen,
  onClose,
  activeTab,
  onTabChange,
  messages,
  onSendMessage,
  onClearChat
}) {
  const [input, setInput] = useState('');
  
  // Shipping calculator state
  const [calcState, setCalcState] = useState('');
  const [calcAmount, setCalcAmount] = useState('1500');
  const [calcResult, setCalcResult] = useState(null);

  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = (textToSend) => {
    const text = (textToSend ?? input).trim();
    if (!text) return;
    onSendMessage(text);
    if (!textToSend) setInput('');
  };

  const setActiveTab = onTabChange;
  const handleClearChat = onClearChat;

  const handleRunShippingCalc = () => {
    if (!calcState) return;
    const res = calculateShipping(calcState, calcAmount);
    setCalcResult(res);
  };

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      width: '420px',
      height: '620px',
      maxWidth: 'calc(100vw - 32px)',
      maxHeight: 'calc(100vh - 48px)',
      background: '#ffffff',
      borderRadius: '24px',
      boxShadow: '0 20px 60px rgba(13, 33, 20, 0.25)',
      border: '1px solid rgba(45, 90, 60, 0.2)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 1000,
      overflow: 'hidden',
      animation: 'slideUp 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
    }}>
      {/* Header */}
      <div style={{
        background: 'linear-gradient(135deg, #0d2114 0%, #1c452b 100%)',
        color: '#ffffff',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid rgba(255,255,255,0.1)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Bot size={20} color="#86efac" />
          </div>
          <div>
            <div style={{ fontSize: '0.95rem', fontWeight: '700', letterSpacing: '0.04em' }}>
              PARIMALA Support AI
            </div>
            <div style={{ fontSize: '0.7rem', color: '#86efac', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#10b981' }} />
              Trained on 18 Support Intents & Policies
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            onClick={handleClearChat}
            title="Clear chat"
            aria-label="Clear chat history"
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
            <RotateCcw size={15} />
          </button>

          <button 
            onClick={onClose}
            aria-label="Close chatbot"
            style={{
              background: 'rgba(255,255,255,0.1)',
              border: 'none',
              borderRadius: '50%',
              width: '32px',
              height: '32px',
              color: '#fff',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer'
            }}>
            <X size={18} />
          </button>
        </div>
      </div>

      {/* Mode Sub-Header Navigation */}
      <div style={{
        display: 'flex',
        background: '#edf4ef',
        borderBottom: '1px solid rgba(45, 90, 60, 0.1)',
        padding: '4px'
      }}>
        <button
          onClick={() => setActiveTab('chat')}
          style={{
            flex: 1,
            padding: '8px',
            borderRadius: '12px',
            fontSize: '0.78rem',
            fontWeight: activeTab === 'chat' ? '700' : '500',
            background: activeTab === 'chat' ? '#ffffff' : 'transparent',
            color: activeTab === 'chat' ? '#143821' : 'var(--text-muted)',
            boxShadow: activeTab === 'chat' ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}>
          <HelpCircle size={14} /> FAQ Support
        </button>

        <button
          onClick={() => setActiveTab('shipping')}
          style={{
            flex: 1,
            padding: '8px',
            borderRadius: '12px',
            fontSize: '0.78rem',
            fontWeight: activeTab === 'shipping' ? '700' : '500',
            background: activeTab === 'shipping' ? '#ffffff' : 'transparent',
            color: activeTab === 'shipping' ? '#143821' : 'var(--text-muted)',
            boxShadow: activeTab === 'shipping' ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}>
          <Calculator size={14} /> Shipping Rate
        </button>

        <button
          onClick={() => setActiveTab('unboxing')}
          style={{
            flex: 1,
            padding: '8px',
            borderRadius: '12px',
            fontSize: '0.78rem',
            fontWeight: activeTab === 'unboxing' ? '700' : '500',
            background: activeTab === 'unboxing' ? '#ffffff' : 'transparent',
            color: activeTab === 'unboxing' ? '#143821' : 'var(--text-muted)',
            boxShadow: activeTab === 'unboxing' ? '0 2px 8px rgba(0,0,0,0.05)' : 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '6px'
          }}>
          <ShieldAlert size={14} /> Unboxing Rule
        </button>
      </div>

      {/* Main Tab Content Body */}
      {activeTab === 'chat' && (
        <>
          {/* Chat Messages */}
          <div style={{
            flex: 1,
            padding: '16px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            background: '#f9fbf9'
          }}>
            {messages.map((m) => (
              <div
                key={m.id}
                style={{
                  display: 'flex',
                  justifyContent: m.sender === 'user' ? 'flex-end' : 'flex-start',
                  gap: '8px'
                }}
              >
                {m.sender === 'bot' && (
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '50%',
                    background: '#143821',
                    color: '#fff',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.7rem',
                    flexShrink: 0
                  }}>
                    <Bot size={14} color="#86efac" />
                  </div>
                )}

                <div style={{
                  maxWidth: '82%',
                  padding: '12px 16px',
                  borderRadius: m.sender === 'user' ? '16px 16px 4px 16px' : '16px 16px 16px 4px',
                  background: m.sender === 'user' ? '#143821' : '#ffffff',
                  color: m.sender === 'user' ? '#ffffff' : '#23382a',
                  fontSize: '0.85rem',
                  lineHeight: 1.5,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                  border: m.sender === 'bot' ? '1px solid rgba(45,90,60,0.12)' : 'none',
                  whiteSpace: 'pre-line'
                }}>
                  {renderFormattedLine(m.text)}
                  <div style={{
                    fontSize: '0.65rem',
                    opacity: 0.7,
                    marginTop: '4px',
                    textAlign: 'right'
                  }}>
                    {m.timestamp}
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Support Questions Carousel matching the 18 ChatGPT Intents */}
          <div style={{
            padding: '8px 12px',
            background: '#edf4ef',
            borderTop: '1px solid rgba(45,90,60,0.1)',
            overflowX: 'auto',
            whiteSpace: 'nowrap',
            display: 'flex',
            gap: '8px'
          }}>
            {CHATBOT_INTENTS.map((intent) => (
              <button
                key={intent.id}
                onClick={() => handleSend(intent.question)}
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(45,90,60,0.2)',
                  borderRadius: '16px',
                  padding: '6px 12px',
                  fontSize: '0.75rem',
                  color: '#143821',
                  fontWeight: '600',
                  cursor: 'pointer',
                  flexShrink: 0
                }}
              >
                {intent.shortChip}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <div style={{
            padding: '12px 16px',
            background: '#ffffff',
            borderTop: '1px solid rgba(45, 90, 60, 0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}>
            <input
              type="text"
              placeholder="Ask about shipping, unboxing, returns..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              style={{
                flex: 1,
                border: '1px solid rgba(45, 90, 60, 0.2)',
                borderRadius: '20px',
                padding: '10px 16px',
                outline: 'none',
                fontSize: '0.85rem',
                background: '#f9fbf9'
              }}
            />
            <button
              onClick={() => handleSend()}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#143821',
                color: '#ffffff',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer'
              }}
            >
              <Send size={16} />
            </button>
          </div>
        </>
      )}

      {/* Tab: Shipping Fee Calculator */}
      {activeTab === 'shipping' && (
        <div style={{ padding: '20px', overflowY: 'auto', flex: 1, background: '#f9fbf9' }}>
          <h3 style={{ fontSize: '1.1rem', fontWeight: '700', color: '#143821', marginBottom: '8px' }}>
            PARIMALA Shipping Calculator
          </h3>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
            Enter your State or City to check exact shipping rates based on standard or Special Shipping Zones.
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '16px' }}>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: '700', color: '#143821' }}>
                Delivery State / Location:
              </label>
              <input 
                type="text" 
                placeholder="e.g. Kerala, Delhi, Assam, J&K..." 
                value={calcState}
                onChange={(e) => setCalcState(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  border: '1px solid rgba(45,90,60,0.2)',
                  fontSize: '0.85rem',
                  marginTop: '4px'
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: '700', color: '#143821' }}>
                Cart Total (₹):
              </label>
              <input 
                type="number" 
                value={calcAmount}
                onChange={(e) => setCalcAmount(e.target.value)}
                style={{
                  width: '100%',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  border: '1px solid rgba(45,90,60,0.2)',
                  fontSize: '0.85rem',
                  marginTop: '4px'
                }}
              />
            </div>

            <button
              onClick={handleRunShippingCalc}
              style={{
                background: '#143821',
                color: '#fff',
                padding: '12px',
                borderRadius: '12px',
                fontWeight: '700',
                fontSize: '0.85rem',
                cursor: 'pointer'
              }}
            >
              Calculate Rate
            </button>
          </div>

          {calcResult && (
            <div style={{
              background: '#eef7f1',
              border: '1px solid rgba(45,90,60,0.2)',
              borderRadius: '16px',
              padding: '16px'
            }}>
              <div style={{ fontSize: '0.8rem', fontWeight: '700', color: '#143821' }}>
                Zone: {calcResult.zoneType}
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: '800', color: '#10b981', margin: '4px 0' }}>
                {calcResult.fee === 0 ? 'FREE Shipping' : `₹${calcResult.fee}`}
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                {calcResult.message}
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tab: Unboxing Video Checklist */}
      {activeTab === 'unboxing' && (
        <div style={{ padding: '20px', overflowY: 'auto', flex: 1, background: '#f9fbf9' }}>
          <div style={{
            background: '#fff3cd',
            border: '1px solid #ffeeba',
            padding: '14px',
            borderRadius: '14px',
            marginBottom: '16px'
          }}>
            <h4 style={{ fontSize: '0.95rem', fontWeight: '700', color: '#856404', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldAlert size={18} /> Mandatory Unboxing Video
            </h4>
            <p style={{ fontSize: '0.78rem', color: '#856404', marginTop: '4px' }}>
              Under PARIMALA Refund & Replacement Policy, claims for damage, breakage, or missing items REQUIRE an unedited unboxing video within 2 days of delivery.
            </p>
          </div>

          <h4 style={{ fontSize: '0.85rem', fontWeight: '700', color: '#143821', marginBottom: '10px' }}>
            Video Checklist Requirements:
          </h4>
          <ul style={{ fontSize: '0.82rem', color: '#23382a', paddingLeft: '20px', lineHeight: 1.8 }}>
            <li>Continuous, single-take video recording (no cuts or edits).</li>
            <li>Clear view of outer courier label and tracking barcode.</li>
            <li>Opening of sealed outer courier packaging.</li>
            <li>Inspecting perfume bottle condition / atomizer / leakage.</li>
            <li>Submitting claim within <strong>2 days of delivery</strong> to <strong>support@parimala.com</strong>.</li>
          </ul>
        </div>
      )}
    </div>
  );
}
