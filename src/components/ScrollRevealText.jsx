import { useRef, useEffect, useState } from 'react';

// High-fidelity brand logos mimicking Marcin Baran's exact client listing
const SAPLogo = () => (
  <div style={{
    border: '2px solid currentColor',
    borderRadius: '3px',
    padding: '2.5px 10px',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.65,
    color: 'inherit'
  }}>
    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '13px', lineHeight: 1, letterSpacing: '0.05em' }}>SAP</span>
  </div>
);

const AlokaiLogo = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.65, color: 'inherit' }}>
    <svg viewBox="0 0 24 24" fill="currentColor" style={{ height: '18px', width: '18px' }}>
      <circle cx="6" cy="6" r="3"/>
      <circle cx="18" cy="6" r="3"/>
      <circle cx="6" cy="18" r="3"/>
      <circle cx="18" cy="18" r="3"/>
      <circle cx="12" cy="12" r="4"/>
    </svg>
    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', letterSpacing: '-0.03em' }}>alokai</span>
  </div>
);

const CloudflightLogo = () => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', opacity: 0.65, color: 'inherit' }}>
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" style={{ height: '18px', width: '18px' }}>
      <path d="M17.5 19A3.5 3.5 0 0 0 21 15.5c0-2.79-2.54-4.5-5-4.5-.42 0-.83.04-1.24.12A7 7 0 0 0 2 12c0 3.87 3.13 7 7 7h8.5Z" />
    </svg>
    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', letterSpacing: '-0.03em' }}>cloudflight</span>
  </div>
);

const EYLogo = () => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.65, color: 'inherit' }}>
    <svg viewBox="0 0 24 8" fill="currentColor" style={{ height: '7px', marginBottom: '2px' }}>
      <path d="M0 8h24L18 0H6z" />
    </svg>
    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '16px', lineHeight: 1, letterSpacing: '-0.05em' }}>EY</span>
  </div>
);

const GoogleLogo = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" style={{ height: '20px', opacity: 0.65, color: 'inherit' }}>
    <path d="M12.24 10.285V14.4h6.887c-.648 2.41-2.519 4.113-5.137 4.113-3.48 0-6.305-2.825-6.305-6.305s2.825-6.305 6.305-6.305c1.49 0 2.857.525 3.935 1.488l3.056-3.056C19.062 2.7 15.937 1.5 12.24 1.5 6.447 1.5 1.75 6.197 1.75 12s4.697 10.5 10.49 10.5c5.786 0 10.26-3.86 10.26-10.5 0-.585-.052-1.155-.15-1.715H12.24z"/>
  </svg>
);

export default function ScrollRevealText({ theme }) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const text = `rogue pixxel llp, a dynamic and innovative digital agency based in ranchi, jharkhand, fuses creativity, innovation, and technology /to deliver bespoke digital experiences that enhance your brand's story. we are committed /to empowering brands in ranchi and beyond /with cutting-edge digital solutions.`;
  const wordsArray = text.split(' ');

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const elementHeight = rect.height;
      const elementTop = rect.top;
      
      const scrollableDistance = elementHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const pinnedProgress = -elementTop / scrollableDistance;
      const progressValue = Math.max(0, Math.min(1, pinnedProgress));
      setProgress(progressValue);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Theme-specific colors matching the brand identity
  const sweepBg = theme === 'light' ? '#43be52' : '#00FF00';
  const activeColor = theme === 'light' ? '#ffffff' : '#000000';

  return (
    <section 
      ref={containerRef}
      style={{
        position: 'relative',
        height: '210vh', // Extended scroll track for perfect sequence spacing
        background: 'transparent',
      }}
    >
      <div 
        className="green-section-cursor"
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 clamp(16px, 6vw, 80px)',
          boxSizing: 'border-box',
          overflow: 'hidden',
          background: sweepBg,
          transition: 'background-color 0.3s ease-in-out'
        }}
      >
        <div style={{
          maxWidth: '1100px',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          height: '100%', // Use full height
          paddingTop: 'clamp(60px, 12vh, 120px)',
          paddingBottom: 'clamp(40px, 8vh, 80px)',
          boxSizing: 'border-box'
        }}>
          {/* Top/Center: Animated text reveal */}
          <div style={{ flex: 1, display: 'flex', alignItems: 'center' }}>
            <p style={{
              fontSize: 'clamp(22px, 3.2vw, 42px)',
              fontWeight: 800,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              letterSpacing: '-0.04em',
              lineHeight: 1.15,
              margin: 0,
              color: activeColor,
              flexWrap: 'wrap',
              display: 'flex',
              rowGap: '12px',
              columnGap: '14px'
            }}>
              {wordsArray.map((word, idx) => {
                // Word level animation range
                // Make it take 0.15 of the progress to complete a single word fade in
                // Start point increases as index goes up
                const totalWords = wordsArray.length;
                const range = 0.70; // Pacing range
                const start = (idx / totalWords) * range;
                const end = start + 0.15;
                
                // Calculate word-level opacity
                let wordOpacity = 0.22; // base low opacity
                if (progress >= start) {
                  const wordProgress = (progress - start) / (end - start);
                  wordOpacity = 0.22 + Math.min(1, Math.max(0, wordProgress)) * (1.0 - 0.22);
                }
                
                // If the word contains a slash, render the slash
                const hasSlash = word.startsWith('/');
                const wordText = hasSlash ? word.substring(1) : word;

                return (
                  <span 
                    key={idx}
                    style={{
                      color: activeColor,
                      opacity: wordOpacity,
                      transition: 'opacity 0.08s ease-out',
                      display: 'inline-flex',
                      alignItems: 'center'
                    }}
                  >
                    {hasSlash && (
                      <span style={{ marginRight: '2px', fontWeight: 800 }}>/</span>
                    )}
                    {wordText}
                  </span>
                );
              })}
            </p>
          </div>

          {/* Premium Call to Action Buttons */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            marginTop: '20px',
            marginBottom: '32px',
            width: '100%',
            justifyContent: 'flex-start',
            boxSizing: 'border-box'
          }}>
            {/* Get a Quote capsule */}
            <a 
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                const contactEl = document.getElementById('contact');
                if (contactEl) {
                  if (window.lenisInstance) {
                    window.lenisInstance.scrollTo(contactEl, { duration: 1.2 });
                  } else {
                    contactEl.scrollIntoView({ behavior: 'smooth' });
                  }
                }
              }}
              style={{
                background: theme === 'light' ? '#ffffff' : '#000000',
                color: theme === 'light' ? '#43be52' : '#00FF00',
                padding: '14px 28px',
                borderRadius: '0px',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '14px',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: theme === 'light' 
                  ? '0 4px 15px rgba(0, 0, 0, 0.08)' 
                  : '0 4px 15px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: 'pointer'
              }}
              className="montone-cta-primary"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)';
                e.currentTarget.style.boxShadow = theme === 'light'
                  ? '0 8px 20px rgba(0, 0, 0, 0.12)'
                  : '0 8px 20px rgba(0, 0, 0, 0.3)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow = theme === 'light' 
                  ? '0 4px 15px rgba(0, 0, 0, 0.08)' 
                  : '0 4px 15px rgba(0, 0, 0, 0.2)';
              }}
            >
              get a quote
            </a>

            {/* Chat with Us capsule */}
            <a 
              href="mailto:hello@theroguepixxel.com"
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                color: theme === 'light' ? '#ffffff' : '#000000',
                border: theme === 'light' ? '1px solid rgba(255, 255, 255, 0.35)' : '1px solid rgba(0, 0, 0, 0.2)',
                padding: '13px 28px',
                borderRadius: '0px',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '14px',
                textDecoration: 'none',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
                cursor: 'pointer'
              }}
              className="montone-cta-secondary"
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px) scale(1.03)';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.15)';
                if (theme === 'light') {
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.6)';
                } else {
                  e.currentTarget.style.borderColor = 'rgba(0, 0, 0, 0.4)';
                }
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)';
                e.currentTarget.style.borderColor = theme === 'light' ? 'rgba(255, 255, 255, 0.35)' : 'rgba(0, 0, 0, 0.2)';
              }}
            >
              chat with us
            </a>
          </div>

          {/* Bottom: Client Showcase block matching Screenshot 2 */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
            paddingTop: '8px',
            width: '100%',
          }}>
            {/* Apple Liquid Glass Separator Line */}
            <div style={{
              height: '2px',
              width: '100%',
              background: theme === 'light'
                ? 'linear-gradient(90deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.8) 20%, rgba(255, 255, 255, 0.8) 80%, rgba(255, 255, 255, 0.1) 100%)'
                : 'linear-gradient(90deg, rgba(0, 0, 0, 0.05) 0%, rgba(0, 0, 0, 0.45) 20%, rgba(0, 0, 0, 0.45) 80%, rgba(0, 0, 0, 0.05) 100%)',
              boxShadow: theme === 'light'
                ? '0 1px 3px 0 rgba(0, 0, 0, 0.04), inset 0 0.5px 0 0 rgba(255, 255, 255, 0.95)'
                : '0 1px 3px 0 rgba(0, 0, 0, 0.12), inset 0 0.5px 0 0 rgba(255, 255, 255, 0.15)',
              borderRadius: '10px',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
            }} />
            {/* Title */}
            <span style={{
              fontFamily: 'monospace',
              fontSize: '11px',
              fontWeight: 600,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: activeColor,
              opacity: 0.5,
            }}>
              [ trusted by the best innovative & visionary brands ]
            </span>

            {/* Logo Row */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '24px',
              color: activeColor,
              width: '100%',
            }}>
              <SAPLogo />
              <AlokaiLogo />
              <CloudflightLogo />
              <EYLogo />
              <GoogleLogo />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
