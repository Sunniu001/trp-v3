import React, { useState } from 'react';
import { MapPin, Phone, Mail, ChevronDown } from 'lucide-react';

export default function ContactForm({ theme }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    purpose: 'Service Query',
    services: [],
    message: ''
  });
  const [status, setStatus] = useState('idle'); // idle, transmitting, complete

  const availableServices = [
    'Website', 'Web App', 'Mobile App', 'Digital Marketing', 'Offline Campaigns', 'Others'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleService = (service) => {
    setFormData(prev => {
      const isSelected = prev.services.includes(service);
      if (isSelected) {
        return { ...prev, services: prev.services.filter(s => s !== service) };
      } else {
        return { ...prev, services: [...prev.services, service] };
      }
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setStatus('transmitting');
    setTimeout(() => {
      setStatus('complete');
      setTimeout(() => setStatus('idle'), 3000);
      setFormData({ name: '', phone: '', email: '', purpose: 'Service Query', services: [], message: '' });
    }, 1500);
  };

  const isLight = theme === 'light';
  const neonGreen = isLight ? '#43be52' : '#00FF00';
  const termBg = isLight ? '#ffffff' : '#050505';
  const termBorder = isLight ? 'rgba(67, 190, 82, 0.25)' : 'rgba(0, 255, 0, 0.15)';
  const termText = isLight ? '#041407' : '#ffffff';
  const termMuted = isLight ? 'rgba(4, 20, 7, 0.6)' : 'rgba(255, 255, 255, 0.4)';
  const termInputBg = isLight ? 'rgba(67, 190, 82, 0.03)' : 'rgba(255, 255, 255, 0.02)';
  const termInputBorder = isLight ? 'rgba(67, 190, 82, 0.2)' : 'rgba(255, 255, 255, 0.1)';

  const targets = [
    { id: 'address', label: 'Lajpat Nagar, Pundag,\nRanchi JH - 834004', icon: MapPin },
    { id: 'phone', label: '(+91)960-880-8008', icon: Phone },
    { id: 'email', label: 'hello@theroguepixel.com', icon: Mail }
  ];

  return (
    <section id="contact" style={{
      width: '100%',
      padding: '20px 5vw 100px 5vw',
      boxSizing: 'border-box',
      display: 'flex',
      justifyContent: 'center',
      background: 'transparent'
    }}>
      {/* Terminal Container */}
      <div style={{
        width: '100%',
        maxWidth: '1200px',
        background: termBg,
        border: `1px solid ${termBorder}`,
        borderRadius: '8px',
        overflow: 'hidden',
        boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
      }}>
        
        {/* Terminal Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '14px 20px',
          borderBottom: `1px solid ${termBorder}`,
          background: isLight ? 'rgba(67, 190, 82, 0.05)' : 'rgba(0, 255, 0, 0.02)'
        }}>
          {/* Mac Controls */}
          <div style={{ display: 'flex', gap: '8px' }}>
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ff5f56' }} />
            <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ffbd2e' }} />
          </div>
          
          {/* Title */}
          <div style={{
            fontFamily: 'monospace',
            fontSize: '12px',
            color: termMuted,
            letterSpacing: '0.05em'
          }}>
            rogue_onboard_terminal.sh
          </div>

          {/* Status */}
          <div style={{
            fontFamily: 'monospace',
            fontSize: '12px',
            color: neonGreen,
            letterSpacing: '0.05em',
            fontWeight: 'bold'
          }}>
            HOST // SECURE
          </div>
        </div>

        {/* Dynamic Terminal Body */}
        <div style={{
          display: 'flex',
          flexDirection: 'row',
          flexWrap: 'wrap',
          minHeight: '600px',
          position: 'relative'
        }}>
          
          {/* Left Side: The Tactical Radar Map */}
          <div style={{
            flex: '3.5 1 350px',
            position: 'relative',
            minHeight: '600px',
            borderRight: `1px solid ${termBorder}` // Divider between map and form
          }}>
            {/* Map Overlay to prevent scrolling hijacking */}
            <div style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              background: isLight ? 'rgba(67, 190, 82, 0.05)' : 'rgba(0, 255, 0, 0.03)',
              pointerEvents: 'none',
              zIndex: 2
            }} />

            {/* Embedded Google Map with Hacker Filter */}
            <div style={{
              width: '100%',
              height: '100%',
              position: 'relative',
              zIndex: 1,
              filter: isLight ? 'grayscale(80%) sepia(20%) hue-rotate(80deg) opacity(80%)' : 'invert(100%) grayscale(100%) contrast(130%) brightness(80%)'
            }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14660.106450091391!2d85.29290085!3d23.33300585!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f4e17e4f3a9e33%3A0xa64b38345c2250ea!2sPundag%2C%20Ranchi%2C%20Jharkhand!5e0!3m2!1sen!2sin!4v1716000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Rogue Pixxel Radar Grid"
              ></iframe>
            </div>

            {/* Central Radar Ping UI (Neon Green) */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 3
            }}>
              {/* Core Dot */}
              <div style={{
                width: '16px',
                height: '16px',
                background: neonGreen,
                borderRadius: '50%',
                position: 'absolute',
                boxShadow: `0 0 20px ${neonGreen}`
              }} />
              
              {/* Radar Pulse 1 */}
              <div style={{
                width: '60px',
                height: '60px',
                border: `2px solid ${neonGreen}`,
                borderRadius: '50%',
                position: 'absolute',
                animation: 'radar-pulse 2.5s infinite cubic-bezier(0.4, 0, 0.2, 1)'
              }} />
              
              {/* Radar Pulse 2 */}
              <div style={{
                width: '120px',
                height: '120px',
                border: `1px solid ${neonGreen}`,
                borderRadius: '50%',
                position: 'absolute',
                animation: 'radar-pulse 2.5s infinite cubic-bezier(0.4, 0, 0.2, 1) 1.25s'
              }} />

              {/* Tactical Crosshairs */}
              <div style={{ position: 'absolute', width: '200px', height: '1px', background: isLight ? 'rgba(67,190,82,0.3)' : 'rgba(0,255,0,0.2)' }} />
              <div style={{ position: 'absolute', width: '1px', height: '200px', background: isLight ? 'rgba(67,190,82,0.3)' : 'rgba(0,255,0,0.2)' }} />
              
              {/* Location Label */}
              <div style={{
                position: 'absolute',
                top: '-40px',
                background: 'rgba(0, 0, 0, 0.8)',
                border: `1px solid ${neonGreen}`,
                padding: '4px 12px',
                borderRadius: '2px',
                fontFamily: 'monospace',
                color: neonGreen,
                fontSize: '12px',
                fontWeight: 'bold',
                letterSpacing: '0.1em',
                whiteSpace: 'nowrap'
              }}>
                [ TGT_LOCK: RANCHI_HQ ]
              </div>
            </div>

            <style>{`
              @keyframes radar-pulse {
                0% { transform: scale(0.5); opacity: 1; }
                100% { transform: scale(3.5); opacity: 0; }
              }
            `}</style>
          </div>

          {/* Right Side: The Hacker Form */}
          <div style={{
            flex: '6.5 1 650px',
            padding: 'clamp(24px, 4vw, 40px)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              
              {/* Contact Info Target Panels */}
              <div style={{ marginBottom: '40px' }}>
                <div style={{
                  fontFamily: 'monospace',
                  fontSize: '13px',
                  color: neonGreen,
                  marginBottom: '20px',
                  fontWeight: 700,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase'
                }}>
                  [ SEND US A MESSAGE ]
                </div>
                
                <div style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                  gap: '12px'
                }}>
                  {targets.map(t => (
                    <div
                      key={t.id}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = isLight ? 'rgba(67,190,82,0.05)' : 'rgba(0,255,0,0.05)';
                        e.currentTarget.style.borderColor = neonGreen;
                        const icon = e.currentTarget.querySelector('svg');
                        if(icon) icon.style.color = neonGreen;
                        const textLines = e.currentTarget.querySelectorAll('span');
                        textLines.forEach(span => span.style.color = neonGreen);
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'transparent';
                        e.currentTarget.style.borderColor = termInputBorder;
                        const icon = e.currentTarget.querySelector('svg');
                        if(icon) icon.style.color = termMuted;
                        const textLines = e.currentTarget.querySelectorAll('span');
                        textLines.forEach(span => span.style.color = termMuted);
                      }}
                      style={{
                        background: 'transparent',
                        border: `1px solid ${termInputBorder}`,
                        padding: '16px 12px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: '8px',
                        transition: 'all 0.2s ease',
                        borderRadius: '4px',
                        textAlign: 'center'
                      }}
                    >
                      <t.icon size={20} color={termMuted} style={{ transition: 'color 0.2s ease' }} />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        {t.label.split('\n').map((line, idx) => (
                          <span key={idx} style={{
                            fontFamily: 'monospace',
                            fontSize: '11px',
                            fontWeight: 600,
                            color: termMuted,
                            transition: 'color 0.2s ease'
                          }}>
                            {line}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Text Inputs Row 1 */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
                marginBottom: '20px'
              }}>
                {/* Name */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{
                    fontFamily: 'monospace',
                    fontSize: '11px',
                    color: termMuted,
                    letterSpacing: '0.05em'
                  }}>
                    [ YOUR NAME ]
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Full Name"
                    required
                    style={{
                      background: termInputBg,
                      border: `1px solid ${termInputBorder}`,
                      padding: '14px 16px',
                      fontFamily: 'monospace',
                      fontSize: '13px',
                      color: termText,
                      outline: 'none',
                      borderRadius: '4px',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = neonGreen;
                      e.target.style.boxShadow = `0 0 10px rgba(0, 255, 0, 0.1)`;
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = termInputBorder;
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                {/* Phone */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{
                    fontFamily: 'monospace',
                    fontSize: '11px',
                    color: termMuted,
                    letterSpacing: '0.05em'
                  }}>
                    [ PHONE NUMBER ]
                  </label>
                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Mobile Number"
                    style={{
                      background: termInputBg,
                      border: `1px solid ${termInputBorder}`,
                      padding: '14px 16px',
                      fontFamily: 'monospace',
                      fontSize: '13px',
                      color: termText,
                      outline: 'none',
                      borderRadius: '4px',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = neonGreen;
                      e.target.style.boxShadow = `0 0 10px rgba(0, 255, 0, 0.1)`;
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = termInputBorder;
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
              </div>

              {/* Text Inputs Row 2 */}
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
                gap: '20px',
                marginBottom: '24px'
              }}>
                {/* Email */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{
                    fontFamily: 'monospace',
                    fontSize: '11px',
                    color: termMuted,
                    letterSpacing: '0.05em'
                  }}>
                    [ EMAIL ]
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Email Address"
                    required
                    style={{
                      background: termInputBg,
                      border: `1px solid ${termInputBorder}`,
                      padding: '14px 16px',
                      fontFamily: 'monospace',
                      fontSize: '13px',
                      color: termText,
                      outline: 'none',
                      borderRadius: '4px',
                      transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = neonGreen;
                      e.target.style.boxShadow = `0 0 10px rgba(0, 255, 0, 0.1)`;
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = termInputBorder;
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>

                {/* Purpose */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{
                    fontFamily: 'monospace',
                    fontSize: '11px',
                    color: termMuted,
                    letterSpacing: '0.05em'
                  }}>
                    [ PURPOSE OF MESSAGE ]
                  </label>
                  <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                    <select
                      name="purpose"
                      value={formData.purpose}
                      onChange={handleInputChange}
                      style={{
                        width: '100%',
                        background: termInputBg,
                        border: `1px solid ${termInputBorder}`,
                        padding: '14px 40px 14px 16px',
                        fontFamily: 'monospace',
                        fontSize: '13px',
                        color: termText,
                        outline: 'none',
                        appearance: 'none',
                        borderRadius: '4px',
                        transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
                        cursor: 'pointer'
                      }}
                      onFocus={(e) => {
                        e.target.style.borderColor = neonGreen;
                        e.target.style.boxShadow = `0 0 10px rgba(0, 255, 0, 0.1)`;
                      }}
                      onBlur={(e) => {
                        e.target.style.borderColor = termInputBorder;
                        e.target.style.boxShadow = 'none';
                      }}
                    >
                      <option value="" disabled style={{ color: termMuted }}>Select</option>
                      <option value="Service Query" style={{ background: termBg }}>Service Query</option>
                      <option value="Business Proposition" style={{ background: termBg }}>Business Proposition</option>
                      <option value="Other" style={{ background: termBg }}>Other</option>
                    </select>
                    <ChevronDown size={16} color={termMuted} style={{ position: 'absolute', right: '16px', pointerEvents: 'none' }} />
                  </div>
                </div>
              </div>

              {/* Services Tags */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                <label style={{
                  fontFamily: 'monospace',
                  fontSize: '11px',
                  color: termMuted,
                  letterSpacing: '0.05em'
                }}>
                  [ SERVICES THAT YOU REQUIRE ]
                </label>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                  {availableServices.map(service => {
                    const isSelected = formData.services.includes(service);
                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleService(service)}
                        style={{
                          padding: '10px 16px',
                          background: isSelected ? (isLight ? 'rgba(67,190,82,0.08)' : 'rgba(0,255,0,0.05)') : termInputBg,
                          border: `1px solid ${isSelected ? neonGreen : termInputBorder}`,
                          borderRadius: '4px',
                          fontFamily: 'monospace',
                          fontSize: '12px',
                          color: isSelected ? neonGreen : termMuted,
                          cursor: 'pointer',
                          transition: 'all 0.2s ease',
                          boxShadow: isSelected ? `0 0 10px ${isLight ? 'rgba(67,190,82,0.15)' : 'rgba(0,255,0,0.1)'}` : 'none'
                        }}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Textarea */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '24px', flex: 1 }}>
                <label style={{
                  fontFamily: 'monospace',
                  fontSize: '11px',
                  color: termMuted,
                  letterSpacing: '0.05em'
                }}>
                  [ MESSAGE ]
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about yourself and your project..."
                  required
                  style={{
                    background: termInputBg,
                    border: `1px solid ${termInputBorder}`,
                    padding: '16px',
                    fontFamily: 'monospace',
                    fontSize: '13px',
                    color: termText,
                    outline: 'none',
                    borderRadius: '4px',
                    resize: 'none',
                    flex: 1,
                    minHeight: '120px',
                    transition: 'border-color 0.2s ease, box-shadow 0.2s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = neonGreen;
                    e.target.style.boxShadow = `0 0 10px rgba(0, 255, 0, 0.1)`;
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = termInputBorder;
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status !== 'idle'}
                style={{
                  background: status === 'idle' ? 'transparent' : (status === 'transmitting' ? (isLight ? 'rgba(67,190,82,0.1)' : 'rgba(0,255,0,0.1)') : neonGreen),
                  border: `1px solid ${neonGreen}`,
                  color: status === 'complete' ? (isLight ? '#fff' : '#000') : neonGreen,
                  padding: '16px 24px',
                  fontFamily: 'monospace',
                  fontSize: '13px',
                  fontWeight: 700,
                  letterSpacing: '0.1em',
                  cursor: status === 'idle' ? 'pointer' : 'default',
                  transition: 'all 0.2s ease',
                  width: '100%',
                  borderRadius: '4px',
                  boxShadow: status === 'idle' ? 'none' : `0 0 15px ${isLight ? 'rgba(67,190,82,0.2)' : 'rgba(0,255,0,0.3)'}`
                }}
                onMouseOver={(e) => {
                  if (status === 'idle') {
                    e.target.style.background = isLight ? 'rgba(67,190,82,0.05)' : 'rgba(0,255,0,0.05)';
                    e.target.style.boxShadow = `0 0 15px ${isLight ? 'rgba(67,190,82,0.15)' : 'rgba(0,255,0,0.15)'}`;
                  }
                }}
                onMouseOut={(e) => {
                  if (status === 'idle') {
                    e.target.style.background = 'transparent';
                    e.target.style.boxShadow = 'none';
                  }
                }}
              >
                {status === 'idle' && '[ SEND MESSAGE ]'}
                {status === 'transmitting' && 'SENDING...'}
                {status === 'complete' && 'MESSAGE SENT //'}
              </button>

            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
