import { useState } from 'react';
import { Layers, CheckCircle2, Clock, DollarSign, ArrowRight, Clipboard, Check, Sparkles, HelpCircle } from 'lucide-react';

export default function Configurator({ onPrefillContact }) {
  const [selectedServices, setSelectedServices] = useState([1]); // Web App pre-selected
  const [timelineType, setTimelineType] = useState('standard'); // standard, express, hyper
  const [copied, setCopied] = useState(false);

  const servicesList = [
    { id: 1, name: 'Web Application / Web Dev', cost: 1200, days: 15, desc: 'High-performance interactive web application.' },
    { id: 2, name: 'E-Commerce Solution', cost: 1500, days: 20, desc: 'Digital store, cart systems, payments ledger.' },
    { id: 3, name: 'Mobile Application', cost: 2500, days: 30, desc: 'Bespoke cross-platform mobile apps.' },
    { id: 4, name: 'Corporate Branding & Logo', cost: 600, days: 10, desc: 'Custom logo guidelines, media sheets.' },
    { id: 5, name: 'Social Media Campaign Kit', cost: 400, days: 7, desc: 'Branded promotional graphics & copy templates.' },
    { id: 6, name: 'Search Optimization SEO', cost: 500, days: 10, desc: 'Technical audits, page boosts, local ranking.' }
  ];

  const handleServiceToggle = (id) => {
    if (selectedServices.includes(id)) {
      if (selectedServices.length > 1) {
        setSelectedServices(selectedServices.filter(sId => sId !== id));
      }
    } else {
      setSelectedServices([...selectedServices, id]);
    }
  };

  // Calculations
  const baseCost = selectedServices.reduce((sum, sId) => {
    const service = servicesList.find(s => s.id === sId);
    return sum + (service ? service.cost : 0);
  }, 0);

  const baseDays = selectedServices.reduce((max, sId) => {
    const service = servicesList.find(s => s.id === sId);
    return Math.max(max, service ? service.days : 0);
  }, 0) + (selectedServices.length * 2); // Add small overhead per added service

  // Timeline multipliers
  let costMultiplier = 1;
  let dayMultiplier = 1;
  let timelineLabel = 'Standard Pace';

  if (timelineType === 'express') {
    costMultiplier = 1.2; // 20% speed premium
    dayMultiplier = 0.75; // 25% faster
    timelineLabel = 'Express Track';
  } else if (timelineType === 'hyper') {
    costMultiplier = 1.45; // 45% speed premium
    dayMultiplier = 0.55; // 45% faster
    timelineLabel = 'Hyper Rogue Speed';
  }

  const finalCost = Math.round(baseCost * costMultiplier);
  const finalDays = Math.round(baseDays * dayMultiplier);

  // Generate suggested stack
  let suggestedStack = 'Vite + React Core + Vanilla CSS';
  if (selectedServices.includes(3)) {
    suggestedStack = 'React Native / Expo + Cloud APIs';
  } else if (selectedServices.includes(2) || selectedServices.length > 3) {
    suggestedStack = 'Next.js WebApp + API Hub + Payments';
  }

  const getScopeOutlineString = () => {
    const servicesNames = selectedServices.map(sId => {
      const s = servicesList.find(item => item.id === sId);
      return s ? s.name : '';
    }).join(', ');
    return `Scope: ${servicesNames} | Timeline: ${timelineLabel} (${finalDays} Days) | Est Budget: $${finalCost}`;
  };

  const handleCopyScope = () => {
    navigator.clipboard.writeText(getScopeOutlineString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleApplyToForm = () => {
    if (onPrefillContact) {
      onPrefillContact({
        message: `I configured my project using the Scope Planner. 
Services Selected: ${selectedServices.map(sId => servicesList.find(s => s.id === sId)?.name).join(', ')}. 
Timeline: ${timelineLabel} (${finalDays} Days). 
Estimated Target: $${finalCost}.`,
        services: selectedServices.map(sId => servicesList.find(s => s.id === sId)?.name).join(', ')
      });
      // Scroll to contact form
      const element = document.getElementById('contact');
      if (element) {
        window.scrollTo({
          top: element.offsetTop - 80,
          behavior: 'smooth'
        });
      }
    }
  };

  return (
    <section id="configurator" className="section" style={{ position: 'relative' }}>
      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="badge">Interactive Planner</div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', marginBottom: '16px' }}>
            Configure Your Redesign Scope
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            Gamify your digital transformation. Select the custom capabilities you need below and view estimated time/cost.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '32px',
        }} className="configurator-grid">
          
          {/* Options Panel */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>
            
            {/* Step 1: Select Services */}
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: '#fff' }}>
                <span style={{ color: 'var(--primary)', fontWeight: 800 }}>1.</span> Select Core Services
              </h3>
              
              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '16px'
              }}>
                {servicesList.map((service) => {
                  const isChecked = selectedServices.includes(service.id);
                  return (
                    <div
                      key={service.id}
                      onClick={() => handleServiceToggle(service.id)}
                      className="glass-panel"
                      style={{
                        padding: '20px',
                        cursor: 'pointer',
                        border: isChecked ? '1px solid var(--primary)' : '1px solid var(--border-color)',
                        background: isChecked ? 'rgba(139, 92, 246, 0.06)' : 'var(--bg-card)',
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '14px',
                        position: 'relative'
                      }}
                    >
                      <div style={{
                        marginTop: '2px',
                        color: isChecked ? 'var(--primary)' : 'var(--text-muted)'
                      }}>
                        <CheckCircle2 size={18} fill={isChecked ? 'var(--primary-glow)' : 'transparent'} />
                      </div>
                      <div>
                        <h4 style={{ fontSize: '0.98rem', color: '#fff', marginBottom: '4px' }}>{service.name}</h4>
                        <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', lineHeight: 1.3, marginBottom: '8px' }}>
                          {service.desc}
                        </p>
                        <div style={{ display: 'flex', gap: '12px', fontSize: '0.75rem', fontWeight: 600 }}>
                          <span style={{ color: 'var(--secondary)' }}>Est. ${service.cost}</span>
                          <span style={{ color: 'var(--text-muted)' }}>~{service.days} Days</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Choose Timeline Speed */}
            <div>
              <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px', color: '#fff' }}>
                <span style={{ color: 'var(--secondary)', fontWeight: 800 }}>2.</span> Delivery Pace
              </h3>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '16px'
              }}>
                {[
                  { id: 'standard', title: 'Standard', mult: 'x1.0 cost', desc: 'Optimal care' },
                  { id: 'express', title: 'Express', mult: '+20% cost', desc: '25% faster' },
                  { id: 'hyper', title: 'Hyper Rogue', mult: '+45% cost', desc: '45% faster' }
                ].map((item) => {
                  const isChecked = timelineType === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => setTimelineType(item.id)}
                      className="glass-panel"
                      style={{
                        padding: '16px',
                        cursor: 'pointer',
                        border: isChecked ? '1px solid var(--secondary)' : '1px solid var(--border-color)',
                        background: isChecked ? 'rgba(0, 242, 254, 0.05)' : 'var(--bg-card)',
                        textAlign: 'center',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '4px'
                      }}
                    >
                      <span style={{ fontWeight: 700, color: isChecked ? 'var(--secondary)' : '#fff', fontSize: '0.92rem' }}>{item.title}</span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>{item.mult}</span>
                      <span style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{item.desc}</span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Calculator Output Panel */}
          <div className="glass-panel" style={{
            padding: '36px',
            border: '1px solid var(--primary-border)',
            background: 'linear-gradient(135deg, rgba(15,15,22,0.9) 0%, rgba(25,25,38,0.7) 100%)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            textAlign: 'left',
            boxShadow: 'var(--shadow-neon)'
          }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--primary)', textTransform: 'uppercase', letterSpacing: '0.15em' }}>
                  Live Quote Calculator
                </span>
                <span style={{ display: 'flex', gap: '4px', alignItems: 'center', fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                  <Clock size={12} /> Live Synced
                </span>
              </div>

              {/* Estimate displays */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '32px' }}>
                
                {/* Cost */}
                <div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Estimated Target Budget</span>
                  <div style={{ display: 'flex', alignItems: 'baseline', color: '#fff' }}>
                    <span style={{ fontSize: '3rem', fontWeight: 800, lineHeight: 1 }}>
                      ${finalCost.toLocaleString()}
                    </span>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginLeft: '8px' }}>USD</span>
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Delivery Timeline</span>
                  <div style={{ display: 'flex', alignItems: 'baseline', color: 'var(--secondary)' }}>
                    <span style={{ fontSize: '2.2rem', fontWeight: 800, lineHeight: 1 }}>
                      {finalDays}
                    </span>
                    <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginLeft: '8px' }}>Working Days</span>
                  </div>
                </div>

                {/* Tech Stack */}
                <div style={{
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.05)',
                  borderRadius: '10px',
                  padding: '16px'
                }}>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginBottom: '4px' }}>
                    RECOMMENDED ARCHITECTURE
                  </div>
                  <div style={{ fontSize: '0.92rem', color: '#fff', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Sparkles size={14} color="var(--primary)" />
                    {suggestedStack}
                  </div>
                </div>

              </div>
            </div>

            {/* CTA Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <button className="btn-primary" onClick={handleApplyToForm} style={{ width: '100%', justifyContent: 'center' }}>
                Apply Scope to Message Form <ArrowRight size={18} />
              </button>
              
              <button
                className="btn-secondary"
                onClick={handleCopyScope}
                style={{ width: '100%', justifyContent: 'center', gap: '8px' }}
              >
                {copied ? <Check size={16} color="var(--secondary)" /> : <Clipboard size={16} />}
                {copied ? 'Scope Copied!' : 'Copy Scope String'}
              </button>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        .configurator-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 32px;
        }
        @media (min-width: 900px) {
          .configurator-grid {
            grid-template-columns: 1.1fr 0.9fr;
          }
        }
      `}</style>
    </section>
  );
}
