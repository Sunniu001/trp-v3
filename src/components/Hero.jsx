import { useState, useEffect } from 'react';

export default function Hero({ setActiveSection, theme }) {
  const words = [
    'websites',
    'apps',
    'development',
    'branding',
    'media',
    'marketing',
    'SEO',
    'pixxel'
  ];

  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  // 1. Coordinates HUD tracker (dynamically mapping mouse viewport coordinates)
  useEffect(() => {
    const handleGlobalMouseMove = (e) => {
      const gridX = Math.round(e.clientX / 20);
      const gridY = Math.round(e.clientY / 18);
      setCoords({ x: gridX, y: gridY });
    };
    window.addEventListener('mousemove', handleGlobalMouseMove);
    return () => window.removeEventListener('mousemove', handleGlobalMouseMove);
  }, []);

  // Slot words interval
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % words.length);
        setIsTransitioning(false);
      }, 250);
    }, 3200);

    return () => clearInterval(interval);
  }, [words.length]);

  const handleScrollClick = (e) => {
    e.preventDefault();
    setActiveSection('services');
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      window.scrollTo({
        top: servicesSection.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  const gridColor = theme === 'light' ? 'rgba(67, 190, 82, 0.04)' : 'rgba(0, 255, 0, 0.015)';
  const ribbonBorder = theme === 'light' ? 'rgba(67, 190, 82, 0.15)' : 'rgba(0, 255, 0, 0.1)';

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden',
        boxSizing: 'border-box',
        // Blueprint digital grid background
        backgroundImage: `linear-gradient(to right, ${gridColor} 1px, transparent 1px), linear-gradient(to bottom, ${gridColor} 1px, transparent 1px)`,
        backgroundSize: '50px 50px',
        paddingTop: '100px', // Spacing for navbar
      }}
    >
      
      {/* 2. Floating Coordinates HUD Badge */}
      <div style={{
        position: 'absolute',
        top: '110px',
        left: 'clamp(16px, 4vw, 48px)',
        fontFamily: 'monospace',
        fontSize: '9px',
        letterSpacing: '0.12em',
        color: theme === 'light' ? '#43be52' : '#00FF00',
        border: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.2)' : '1px solid rgba(0, 255, 0, 0.2)',
        padding: '5px 10px',
        borderRadius: '4px',
        background: theme === 'light' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(8, 9, 10, 0.9)',
        zIndex: 2,
        pointerEvents: 'none',
        boxShadow: theme === 'light' ? '0 2px 8px rgba(0, 0, 0, 0.05)' : '0 2px 8px rgba(0, 0, 0, 0.5)'
      }}>
        NODE // X:{coords.x} Y:{coords.y}
      </div>

      {/* Background radial gradient mesh matching Screenshot 1 */}
      <div style={{
        position: 'absolute',
        top: '15%',
        right: '10%',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: theme === 'light' 
          ? 'radial-gradient(circle, rgba(67, 190, 82, 0.06) 0%, transparent 70%)'
          : 'radial-gradient(circle, rgba(0, 255, 0, 0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
        zIndex: 0,
        filter: 'blur(50px)'
      }} />

      {/* Hero Content Area */}
      <div style={{
        position: 'relative',
        zIndex: 1,
        width: '100%',
        maxWidth: '1600px',
        margin: '0 auto',
        padding: '0 48px',
        display: 'flex',
        flexDirection: 'column',
        gap: '24px',
        textAlign: 'left',
        marginTop: 'auto',
        marginBottom: '64px',
        boxSizing: 'border-box'
      }}>
        
        {/* Massive Headline matching montone/vibe coding style */}
        <h1 style={{
          fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
          fontWeight: 800,
          fontSize: 'clamp(2.8rem, 7.5vw, 6.2rem)',
          lineHeight: 0.95,
          letterSpacing: '-0.04em',
          color: 'var(--ink)',
          textTransform: 'lowercase',
          margin: 0,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'baseline',
          gap: '0.15em'
        }}>
          <span>rogue</span>
          <span style={{ color: 'var(--brand)' }}>/</span>
          
          {/* Animated slot container */}
          <span 
            style={{ 
              color: 'var(--brand)', 
              fontStyle: words[index] === 'pixxel' ? 'italic' : 'normal',
              display: 'inline-block',
              transition: 'opacity 0.25s, transform 0.25s',
              willChange: 'transform, opacity'
            }} 
            className={`hero-word-slot ${isTransitioning ? 'exit' : 'enter'}`}
          >
            {words[index]}
          </span>
        </h1>

        {/* Scroll explorer hint matching Screenshot 1 */}
        <div style={{ display: 'flex', marginTop: '12px' }}>
          <a 
            href="#services" 
            onClick={handleScrollClick} 
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: 'var(--ink-soft)',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
              textDecoration: 'none',
              fontFamily: 'monospace'
            }} 
            className="hero-scroll-link"
          >
            {/* Pulsing horizontal line matching Screenshot 1 */}
            <div style={{
              width: '32px',
              height: '1px',
              background: 'var(--brand)',
              position: 'relative',
              overflow: 'hidden'
            }}>
              <div style={{
                position: 'absolute',
                top: 0,
                left: '-100%',
                width: '100%',
                height: '100%',
                background: theme === 'light' ? '#ffffff' : 'var(--brand)',
                animation: 'scrollPulse 2.5s ease-in-out infinite'
              }} />
            </div>
            
            <span>SCROLL</span>
          </a>
        </div>

      </div>

      {/* 3. Brutalist Operational Metrics Ribbon */}
      <div style={{
        width: '100%',
        borderTop: `1px solid ${ribbonBorder}`,
        background: theme === 'light' ? 'rgba(248, 249, 250, 0.7)' : 'rgba(8, 9, 10, 0.7)',
        backdropFilter: 'blur(10px)',
        zIndex: 1,
        position: 'relative'
      }}>
        <div 
          className="hero-metrics-grid"
          style={{
          maxWidth: '1600px',
          margin: '0 auto',
          padding: '24px clamp(16px, 4vw, 48px)',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '24px',
          fontFamily: 'monospace',
          fontSize: '10px',
          letterSpacing: '0.05em',
          color: 'var(--ink-soft)',
          boxSizing: 'border-box'
        }}>
          <div className="metric-hide-mobile">
            [ OPERATIONAL REGION ] 
            <span style={{ color: 'var(--ink)', display: 'block', marginTop: '6px', fontWeight: 700, fontSize: '11px' }}>
              INDIA & TOKYO HUB
            </span>
          </div>
          <div className="metric-hide-mobile">
            [ DESIGN SPEED INDEX ] 
            <span style={{ color: 'var(--brand)', display: 'block', marginTop: '6px', fontWeight: 700, fontSize: '11px' }}>
              99.9% LIGHTHOUSE SCORE
            </span>
          </div>
          <div className="metric-hide-mobile">
            [ CODE REPO SYSTEMS ] 
            <span style={{ color: 'var(--ink)', display: 'block', marginTop: '6px', fontWeight: 700, fontSize: '11px' }}>
              54 SHIPPED NODES
            </span>
          </div>
          <div className="metric-center-mobile" style={{ textAlign: 'right' }}>
            [ ENCRYPT SECURITY ] 
            <span style={{ color: 'var(--brand)', display: 'block', marginTop: '6px', fontWeight: 700, fontSize: '11px' }}>
              ACTIVE DEPLOY v4.1.2
            </span>
          </div>
        </div>
      </div>

      {/* Transition keyframes */}
      <style>{`
        @media (max-width: 768px) {
          .metric-hide-mobile { display: none !important; }
          .metric-center-mobile { text-align: center !important; }
          .hero-metrics-grid { grid-template-columns: 1fr !important; padding-top: 16px !important; padding-bottom: 16px !important; }
        }
        .hero-word-slot.exit {
          opacity: 0;
          transform: translateY(-6px);
        }
        .hero-word-slot.enter {
          opacity: 1;
          transform: translateY(0);
          animation: word-slide-fade 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes word-slide-fade {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollPulse {
          0% { left: -100%; }
          50%, 100% { left: 100%; }
        }
        @media (max-width: 768px) {
          .hero-scroll-link {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
