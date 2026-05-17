import { useState } from 'react';
import { X, Check, Filter, ExternalLink } from 'lucide-react';

export default function PortfolioGrid({ theme }) {
  const [filter, setFilter] = useState('development');
  const [selectedProject, setSelectedProject] = useState(null);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const categories = [
    { id: 'development', label: 'Development' },
    { id: 'design', label: 'Design & Branding' },
    { id: 'marketing', label: 'Marketing' }
  ];

  const projects = [
    {
      id: '01',
      title: 'Ekastha Foundation',
      scope: 'CORE',
      category: 'development',
      tags: ['WEB SYSTEM', 'PAYMENT DEV', 'CHARITY'],
      description: 'A complete bespoke web application that facilitates online donations, donor registries, and foundation activities transparency.',
      features: ['Secure Payment Gateways', 'Tax Receipt Generator', 'Real-time Donation Counters', 'Admin Analytics Panel'],
      bgGradient: 'linear-gradient(135deg, #4f46e5 0%, #06b6d4 100%)',
      image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=600&q=80',
      label: 'view project'
    },
    {
      id: '02',
      title: 'School of Yoga (Ranchi University)',
      scope: 'ENGINE',
      category: 'development',
      tags: ['ACADEMIC PORTAL', 'DIGITAL LIBRARY', 'PAY SECURE'],
      description: 'A comprehensive academic workspace providing Admissions portal, secure payment processing, digital reading room, and class management.',
      features: ['Automated Merit Lists', 'Virtual Book Reading', 'Fee Payment Integration', 'SMS Alerts System'],
      bgGradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
      image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=600&q=80',
      label: 'view system'
    },
    {
      id: '03',
      title: 'Radio Khanchi (RU)',
      scope: 'MEDIA',
      category: 'development',
      tags: ['LIVE STREAM', 'DASHBOARD', 'ICECAST'],
      description: 'Ranchi University\'s community radio platform. Stream real-time shows, schedule radio programs, and track listeners via an active stats dashboard.',
      features: ['Icecast Audio Streaming', 'Show Schedule Calendar', 'Feedback Collection Desk', 'Analytics Dashboard'],
      bgGradient: 'linear-gradient(135deg, #ef4444 0%, #ec4899 100%)',
      image: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=600&q=80',
      label: 'view stream'
    },
    {
      id: '04',
      title: 'Institute of Management Studies (RU)',
      scope: 'CORE',
      category: 'development',
      tags: ['UX/UI DEV', 'SMS TRIGGER', 'AUDIT GATEWAY'],
      description: 'An enterprise educational suite designed for seamless application pipelines, payment audits, student reporting, and real-time SMS triggers.',
      features: ['Multi-step Application Wizard', 'Bank Ledger Synced Gateways', 'SMS Gateway Integration', 'Dynamic Query Desk'],
      bgGradient: 'linear-gradient(135deg, #10b981 0%, #3b82f6 100%)',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=80',
      label: 'view core'
    },
    {
      id: '05',
      title: 'Minj Tour & Travels',
      scope: 'SYSTEM',
      category: 'development',
      tags: ['LIGHTWEIGHT PWA', 'BUS BOOKING', 'SEAT MAP ENGINE'],
      description: 'A lightweight Progressive Web Application that lets customers book buses and tour packages on any device, even on slow regional networks.',
      features: ['Progressive Web App (PWA)', 'Bus Seat Selection Engine', 'Offline Ticket Cache', 'SMS Booking Receipts'],
      bgGradient: 'linear-gradient(135deg, #8b5cf6 0%, #3b82f6 100%)',
      image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
      label: 'view platform'
    },
    {
      id: '06',
      title: 'Odetoodd',
      scope: 'ENGINE',
      category: 'development',
      tags: ['HEADLESS CART', 'INVENTORY API', 'STRIPE SECURE'],
      description: 'Bespoke high-end fashion e-commerce storefront integrated with complex inventories, delivery APIs, and vendor administration.',
      features: ['Fluid Product Filters', 'Multi-currency support', 'Stripe & Razorpay integrated', 'Inventory Alert Feed'],
      bgGradient: 'linear-gradient(135deg, #db2777 0%, #7c3aed 100%)',
      image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=600&q=80',
      label: 'view checkout'
    },
    {
      id: '07',
      title: 'Lady K.C. Roy Memorial School',
      scope: 'CORE',
      category: 'development',
      tags: ['PORTAL SYSTEM', 'AI CHATBOT NLP', 'PARENT DESK'],
      description: 'Highly responsive school portal with interactive virtual assistant chatbot for answering parents\' admission queries automatically.',
      features: ['Natural NLP AI Chatbot', 'Event Gallery & News Feed', 'Parent Portal Desk', 'Interactive Virtual Campus Tour'],
      bgGradient: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
      image: 'https://images.unsplash.com/photo-1546410531-bb4caa6b424d?auto=format&fit=crop&w=600&q=80',
      label: 'view portal'
    },
    {
      id: '08',
      title: 'Aaliya Construction',
      scope: 'MEDIA',
      category: 'design',
      tags: ['BRANDING LOGOS', 'VECTOR ENGINE', 'BILLBOARDS'],
      description: 'Complete brand conceptualization, billboard collateral designs, architectural portfolios, and logo frameworks.',
      features: ['Unified Logo System', 'High-res Vector Collaterals', 'Interactive Project Brochures', 'Site Safety Signage Sheets'],
      bgGradient: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=600&q=80',
      label: 'view branding'
    },
    {
      id: '09',
      title: 'Moti Infraheights',
      scope: 'SYSTEM',
      category: 'marketing',
      tags: ['SEO OPTIMIZE', 'GOOGLE ADWORDS', 'LEAD CAPTURE'],
      description: 'A continuous performance marketing and search optimization operation that drove over 350% more organic inbound real estate leads.',
      features: ['Hyperlocal Ranchi SEO', 'Google Search AdWords', 'Lead Funnel Capture Automation', 'Social Media Graphics'],
      bgGradient: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
      image: 'https://images.unsplash.com/photo-1582407947304-fd86f028f716?auto=format&fit=crop&w=600&q=80',
      label: 'view marketing'
    },
    {
      id: '10',
      title: 'Travel Star',
      scope: 'MEDIA',
      category: 'design',
      tags: ['SOCIAL MEDIA', 'VISUAL IDENTITY', 'IDENTITY KITS'],
      description: 'Vibrant tourism branding and social media identity design tailored for high-resonance visual reach.',
      features: ['Dynamic Travel Graphics', 'Instagram Identity Kits', 'Vibrant Logo Adaptations', 'Print Catalogues'],
      bgGradient: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)',
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80',
      label: 'view concepts'
    }
  ];

  const filteredProjects = projects.filter(p => p.category === filter);

  return (
    <section 
      id="portfolio" 
      className="section"
      style={{
        padding: '100px 0',
        background: theme === 'light' ? 'rgba(238, 247, 240, 0.2)' : 'rgba(8, 9, 10, 0.2)',
        borderBottom: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.15)' : '1px solid rgba(0, 255, 0, 0.1)',
        position: 'relative'
      }}
    >
      <div className="container" style={{ maxWidth: '1600px', margin: '0 auto', padding: '0 clamp(16px, 4vw, 48px)', boxSizing: 'border-box' }}>
        
        {/* Section Header */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          textAlign: 'left',
          paddingBottom: '40px',
          borderBottom: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.15)' : '1px solid rgba(0, 255, 0, 0.1)',
          marginBottom: '32px'
        }}>
          <span style={{
            fontFamily: 'monospace',
            fontSize: '11px',
            color: theme === 'light' ? '#43be52' : '#00FF00',
            display: 'block',
            marginBottom: '8px',
            letterSpacing: '0.1em'
          }}>
            // CAPABILITIES COMPONENT
          </span>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'baseline',
            width: '100%',
            flexWrap: 'wrap',
            gap: '24px'
          }}>
            <h2 style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: 'clamp(2.5rem, 5vw, 4rem)',
              fontWeight: 800,
              letterSpacing: '-0.03em',
              margin: 0,
              color: 'var(--ink)',
              textTransform: 'lowercase'
            }}>
              selected works.
            </h2>
            <p style={{
              fontFamily: 'monospace',
              fontSize: '11px',
              color: 'var(--ink-soft)',
              maxWidth: '360px',
              margin: 0,
              lineHeight: 1.5
            }}>
              all projects are custom-tailored from wireframes to custom node APIs. zero off-the-shelf templates.
            </p>
          </div>
        </div>

        {/* Dynamic Category Filter chips */}
        <div className="portfolio-tabs-container" style={{
          display: 'flex',
          gap: '8px',
          marginBottom: '32px',
          overflowX: 'auto',
          whiteSpace: 'nowrap',
          WebkitOverflowScrolling: 'touch',
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          boxSizing: 'border-box'
        }}>
        <style>{`
          .portfolio-tabs-container::-webkit-scrollbar {
            display: none;
          }
        `}</style>
          {categories.map((cat) => {
            const isActive = filter === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setFilter(cat.id)}
                style={{
                  background: isActive 
                    ? (theme === 'light' ? '#43be52' : '#00FF00') 
                    : 'rgba(255, 255, 255, 0.02)',
                  color: isActive 
                    ? '#000000' 
                    : 'var(--ink-soft)',
                  border: theme === 'light'
                    ? `1px solid ${isActive ? '#43be52' : 'rgba(67, 190, 82, 0.2)'}`
                    : `1px solid ${isActive ? '#00FF00' : 'rgba(0, 255, 0, 0.15)'}`,
                  padding: '6px 16px',
                  fontFamily: 'monospace',
                  fontSize: '10px',
                  fontWeight: 700,
                  cursor: 'pointer',
                  borderRadius: '0px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.08em',
                  transition: 'all 0.25s ease'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = theme === 'light' ? '#43be52' : '#00FF00';
                    e.currentTarget.style.color = 'var(--ink)';
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isActive) {
                    e.currentTarget.style.borderColor = theme === 'light' ? 'rgba(67, 190, 82, 0.2)' : 'rgba(0, 255, 0, 0.15)';
                    e.currentTarget.style.color = 'var(--ink-soft)';
                  }
                }}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Project Row List */}
        <div 
          style={{ position: 'relative', width: '100%', boxSizing: 'border-box' }}
          onMouseMove={handleMouseMove}
        >
          {filteredProjects.map((proj) => (
            <div
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              onMouseEnter={() => {
                setHoveredProject(proj);
                document.querySelector('.cursor-dot')?.classList.add('hidden-cursor');
                document.querySelector('.cursor-ring')?.classList.add('hidden-cursor');
              }}
              onMouseLeave={() => {
                setHoveredProject(null);
                document.querySelector('.cursor-dot')?.classList.remove('hidden-cursor');
                document.querySelector('.cursor-ring')?.classList.remove('hidden-cursor');
              }}
              style={{
                display: 'flex',
                flexDirection: 'column',
                boxSizing: 'border-box',
                borderBottom: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.15)' : '1px solid rgba(0, 255, 0, 0.1)',
                padding: '36px 12px',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                position: 'relative',
                overflow: 'hidden'
              }}
              className="project-row"
            >
              {/* Row Content Inner Wrapper */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                width: '100%',
                flexWrap: 'wrap',
                gap: '16px',
                zIndex: 2,
                pointerEvents: 'none'
              }} className="project-row-inner">
                {/* ID & Title */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
                  <span style={{
                    fontFamily: 'monospace',
                    fontSize: '11px',
                    color: 'var(--ink-soft)'
                  }}>
                    {proj.id} / <span style={{ color: theme === 'light' ? '#43be52' : '#00FF00' }}>{proj.scope}</span>
                  </span>
                  <h3 style={{
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    margin: 0,
                    color: 'var(--ink)',
                    transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)'
                  }} className="project-row-title">
                    {proj.title}
                  </h3>
                </div>

                {/* Tech Chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                  {proj.tags.map((tag, idx) => (
                    <span 
                      key={idx} 
                      style={{
                        padding: '4px 10px',
                        background: theme === 'light' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(8, 9, 10, 0.9)',
                        border: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.2)' : '1px solid rgba(0, 255, 0, 0.15)',
                        color: 'var(--ink-soft)',
                        fontFamily: 'monospace',
                        fontSize: '9px',
                        letterSpacing: '0.05em',
                        transition: 'all 0.3s ease'
                      }}
                      className="project-row-tag"
                    >
                      {tag}
                    </span>
                  ))}
                  <span 
                    style={{ 
                      color: theme === 'light' ? '#43be52' : '#00FF00', 
                      marginLeft: '12px',
                      opacity: 0,
                      transform: 'translateX(-8px)',
                      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                    }}
                    className="project-row-arrow"
                  >
                    →
                  </span>
                </div>
              </div>

              {/* Row hover sweep background */}
              <div 
                style={{
                  position: 'absolute',
                  inset: 0,
                  background: theme === 'light' ? 'rgba(67, 190, 82, 0.03)' : 'rgba(0, 255, 0, 0.035)',
                  opacity: 0,
                  transition: 'opacity 0.3s ease',
                  zIndex: 1
                }}
                className="project-row-hover-bg"
              />
            </div>
          ))}
        </div>

      </div>

      {/* Kinetic Follower Image Deck */}
      {hoveredProject && (
        <div 
          style={{
            position: 'fixed',
            pointerEvents: 'none',
            width: '380px',
            height: '240px',
            borderRadius: '0px',
            overflow: 'hidden',
            border: theme === 'light' ? '2px solid #43be52' : '2px solid #00FF00',
            zIndex: 1000,
            boxShadow: theme === 'light' 
              ? '0 25px 60px rgba(67, 190, 82, 0.15)' 
              : '0 25px 60px rgba(0, 255, 0, 0.25)',
            left: `${mousePos.x + 30}px`,
            top: `${mousePos.y - 120}px`,
            transition: 'transform 0.15s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.2s ease',
            opacity: 1,
            boxSizing: 'border-box'
          }}
        >
          <img 
            src={hoveredProject.image} 
            alt={hoveredProject.title} 
            style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
          />
          {/* Scanning Line overlay */}
          <div style={{
            position: 'absolute',
            inset: 0,
            background: theme === 'light' 
              ? 'linear-gradient(to bottom, rgba(255,255,255,0) 50%, rgba(67, 190, 82, 0.02) 50%)'
              : 'linear-gradient(to bottom, rgba(255,255,255,0) 50%, rgba(0, 255, 0, 0.03) 50%)',
            backgroundSize: '100% 4px',
            pointerEvents: 'none'
          }} />
        </div>
      )}

      {/* Hover Cursor Badge ("VIEW PROJECT") */}
      {hoveredProject && (
        <div 
          style={{
            position: 'fixed',
            pointerEvents: 'none',
            width: '82px',
            height: '82px',
            borderRadius: '50%',
            background: theme === 'light' ? '#43be52' : '#00FF00',
            color: '#000000',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1001,
            left: `${mousePos.x - 41}px`,
            top: `${mousePos.y - 41}px`,
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 800,
            fontSize: '9px',
            letterSpacing: '0.04em',
            textTransform: 'uppercase',
            textAlign: 'center',
            lineHeight: 1.15,
            boxShadow: '0 8px 24px rgba(0,0,0,0.18)',
            transform: 'scale(1)',
            transition: 'transform 0.15s ease'
          }}
        >
          <span>view</span>
          <span style={{ fontWeight: 800 }}>project</span>
        </div>
      )}

      {/* Dynamic Detail Overlay Modal */}
      {selectedProject && (
        <div style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(5, 5, 8, 0.85)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          animation: 'fade-in 0.3s ease-out'
        }} onClick={() => setSelectedProject(null)}>
          
          <div className="glass-panel" style={{
            width: '100%',
            maxWidth: '680px',
            border: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.3)' : '1px solid rgba(0, 255, 0, 0.25)',
            boxShadow: theme === 'light' 
              ? '0 30px 60px rgba(0,0,0,0.25)' 
              : '0 30px 60px rgba(0,0,0,0.8)',
            background: theme === 'light' ? 'rgba(255, 255, 255, 0.98)' : 'rgba(8, 9, 10, 0.98)',
            padding: '32px',
            position: 'relative',
            textAlign: 'left',
            overflowY: 'auto',
            maxHeight: '90vh',
            borderRadius: '0px' // Hard brutalist edges!
          }} onClick={(e) => e.stopPropagation()}>
            
            {/* Close Button */}
            <button
              onClick={() => setSelectedProject(null)}
              style={{
                position: 'absolute',
                top: '20px',
                right: '20px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--border-color)',
                color: 'var(--ink)',
                borderRadius: '50%',
                padding: '8px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <X size={18} />
            </button>

            <div className="badge" style={{ 
              marginBottom: '12px',
              fontFamily: 'monospace',
              fontSize: '10px',
              border: theme === 'light' ? '1px solid #43be52' : '1px solid #00FF00',
              color: theme === 'light' ? '#43be52' : '#00FF00',
              padding: '2px 8px',
              display: 'inline-block'
            }}>
              {selectedProject.category.toUpperCase()}
            </div>

            <h2 style={{ 
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '2rem', 
              fontWeight: 800,
              marginBottom: '16px', 
              color: 'var(--ink)' 
            }}>
              {selectedProject.title}
            </h2>

            <p style={{
              color: 'var(--ink-soft)',
              fontSize: '1rem',
              lineHeight: 1.6,
              marginBottom: '24px'
            }}>
              {selectedProject.description}
            </p>

            {/* Specs Grid */}
            <div style={{ marginBottom: '32px' }}>
              <h4 style={{ 
                fontSize: '0.95rem', 
                color: theme === 'light' ? '#43be52' : '#00FF00', 
                marginBottom: '12px', 
                textTransform: 'uppercase', 
                letterSpacing: '0.05em',
                fontFamily: 'monospace',
                fontWeight: 700
              }}>
                What We Delivered
              </h4>
              <ul style={{
                listStyle: 'none',
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                gap: '10px',
                padding: 0,
                margin: 0
              }}>
                {selectedProject.features.map((feature, idx) => (
                  <li key={idx} style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    fontSize: '0.9rem',
                    color: 'var(--ink)'
                  }}>
                    <div style={{
                      background: theme === 'light' ? 'rgba(67, 190, 82, 0.1)' : 'rgba(0, 255, 0, 0.1)',
                      padding: '4px',
                      borderRadius: '50%',
                      color: theme === 'light' ? '#43be52' : '#00FF00',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <Check size={12} />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Visual simulated device screen inside modal */}
            <div style={{
              background: theme === 'light' ? '#f0f2f5' : '#040406',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '0px', // Hard brutalist edges!
              padding: '20px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px'
            }}>
              <div style={{ 
                display: 'flex', 
                gap: '6px', 
                borderBottom: theme === 'light' ? '1px solid rgba(0,0,0,0.06)' : '1px solid rgba(255,255,255,0.05)', 
                paddingBottom: '10px', 
                fontSize: '0.75rem', 
                color: 'var(--ink-soft)', 
                justifyContent: 'space-between',
                fontFamily: 'monospace'
              }}>
                <span>Live Simulator View</span>
                <span>SSL SECURE 🔒</span>
              </div>
              
              <div style={{
                display: 'flex',
                flexDirection: 'column',
                gap: '8px',
                color: 'var(--ink-soft)',
                fontSize: '0.8rem',
                fontFamily: 'monospace'
              }}>
                <div>&gt; Connecting to {selectedProject.title.toLowerCase().replace(/\s+/g, '')}.in...</div>
                <div style={{ color: '#27c93f' }}>&gt; Web Server Active. Latency: 12ms</div>
                <div style={{ color: theme === 'light' ? '#43be52' : '#00FF00' }}>&gt; Initialized custom database, APIs, security keys: SUCCESS.</div>
              </div>
            </div>

          </div>
        </div>
      )}

      <style>{`
        .project-row:hover .project-row-hover-bg {
          opacity: 1 !important;
        }
        .project-row:hover .project-row-title {
          transform: translateX(12px) !important;
          color: ${theme === 'light' ? '#43be52' : '#00FF00'} !important;
        }
        .project-row:hover .project-row-tag {
          color: ${theme === 'light' ? '#43be52' : '#00FF00'} !important;
          border-color: ${theme === 'light' ? '#43be52' : '#00FF00'} !important;
        }
        .project-row:hover .project-row-arrow {
          opacity: 1 !important;
          transform: translateX(0) !important;
        }
        /* Custom cursor hidden states */
        .cursor-dot.hidden-cursor, .cursor-ring.hidden-cursor {
          opacity: 0 !important;
          transform: scale(0) !important;
        }
      `}</style>
    </section>
  );
}
