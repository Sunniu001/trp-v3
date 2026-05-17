import { useState } from 'react';
import { Sparkles, ArrowRight, Heart, Code2, Film, Megaphone } from 'lucide-react';

export default function AboutSection() {
  const [activeStep, setActiveStep] = useState(0);

  const workflowSteps = [
    { title: 'Discovery', desc: 'We dive deep into your target audience, competitors, and functional objectives.' },
    { title: 'Architect & UI', desc: 'Crafting responsive wireframes, glassmorphic prototypes, and fluid layouts.' },
    { title: 'Development', desc: 'Writing clean modular React files, setting up fast build pipelines, and secure databases.' },
    { title: 'Quality Audits', desc: 'Validating response limits, accessibility specs, layout speed, and browser performance.' },
    { title: 'Launch & Scale', desc: 'Deploying to cloud CDNs and setting up technical marketing campaigns to drive traffic.' }
  ];

  return (
    <section id="about" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div className="bg-glow-purple" style={{ top: '30%', left: '70%' }} />

      <div className="container">
        
        {/* Section Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <div className="badge">Who We Are</div>
          <h2 style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)', marginBottom: '16px' }}>
            Ranchi Roots, Global Vision
          </h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto' }}>
            A Ranchi-based digital agency fusing premium tech creativity with scalable business architecture.
          </p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '48px',
          alignItems: 'center'
        }} className="about-grid">
          
          {/* About Text Column */}
          <div style={{ textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.75rem', marginBottom: '20px', color: '#fff' }}>
              We Shape Digital Transformation
            </h3>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '20px' }}>
              Rogue Pixxel LLP is a Ranchi-based digital agency providing full-scale technical development, high-end branding, and tactical search marketing. Whether you are a local retail outlet, a premium education board, or an e-commerce startup looking to reach the globe, our team delivers custom integrations that grow with you.
            </p>

            <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.7, marginBottom: '32px' }}>
              Our media specialists construct high-resonance corporate brochures, catalogs, and branding overhauls, while our developers architect robust mobile applications and office automatons that streamline workflows.
            </p>

            {/* Glowing Quote */}
            <div className="glass-panel" style={{
              padding: '24px',
              borderLeft: '4px solid var(--secondary)',
              background: 'rgba(0, 242, 254, 0.03)',
              position: 'relative'
            }}>
              <p style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.2rem',
                fontWeight: 600,
                fontStyle: 'italic',
                color: '#fff',
                lineHeight: 1.4
              }}>
                "Let your imagination meet our Tech creativity."
              </p>
            </div>
          </div>

          {/* Workflow Interactive Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', textAlign: 'left' }}>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '8px', color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={18} color="var(--primary)" /> Our Delivery Process
            </h3>
            
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '16px' }}>
              Click through our custom execution pipeline to see how we launch pixel-perfect applications:
            </p>

            {/* Workflow Switchers */}
            <div className="glass-panel" style={{
              padding: '24px',
              border: '1px solid var(--border-color)'
            }}>
              <div style={{
                display: 'flex',
                overflowX: 'auto',
                gap: '8px',
                paddingBottom: '16px',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
                marginBottom: '20px'
              }} className="scroll-hidden">
                {workflowSteps.map((step, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveStep(idx)}
                    style={{
                      background: activeStep === idx ? 'var(--primary)' : 'rgba(255,255,255,0.03)',
                      color: activeStep === idx ? '#fff' : 'var(--text-secondary)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      padding: '6px 14px',
                      borderRadius: '20px',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      whiteSpace: 'nowrap',
                      transition: 'var(--transition-fast)'
                    }}
                  >
                    0{idx + 1}. {step.title}
                  </button>
                ))}
              </div>

              {/* Step content */}
              <div style={{ minHeight: '100px', animation: 'fade-in 0.4s ease-out' }}>
                <h4 style={{ fontSize: '1.15rem', color: 'var(--secondary)', marginBottom: '8px' }}>
                  Step 0{activeStep + 1}: {workflowSteps[activeStep].title}
                </h4>
                <p style={{ color: 'var(--text-primary)', fontSize: '0.95rem', lineHeight: 1.6 }}>
                  {workflowSteps[activeStep].desc}
                </p>
              </div>
            </div>

            {/* Faction/Core Pillars Showcase */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '16px',
              marginTop: '12px'
            }}>
              {[
                { title: 'Web/App Code', icon: Code2, color: 'var(--primary)' },
                { title: 'Media Production', icon: Film, color: 'var(--secondary)' },
                { title: 'Trend Marketing', icon: Megaphone, color: 'var(--accent-pink)' }
              ].map((item, idx) => (
                <div key={idx} className="glass-panel" style={{
                  padding: '16px',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px'
                }}>
                  <item.icon size={20} color={item.color} />
                  <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#fff' }}>{item.title}</span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>

      <style>{`
        .about-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 48px;
        }
        @media (min-width: 900px) {
          .about-grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        .scroll-hidden::-webkit-scrollbar {
          height: 4px;
        }
        .scroll-hidden::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1);
        }
      `}</style>
    </section>
  );
}
