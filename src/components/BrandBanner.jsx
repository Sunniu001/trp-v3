import { useRef, useEffect, useState } from 'react';

export default function BrandBanner({ theme }) {
  const containerRef = useRef(null);
  const [progress, setProgress] = useState(0);

  // exact copy in lowercase matching Marcin Baran's style
  const paragraph1 = `we are a ranchi-based production firm offering all kind of digital services. as a full-service digital agency in ranchi, jharkhand, we provide all kinds of digital services, from web development to media production to marketing. whether you're a start-up, a growing business, or aiming to reach a global audience, rogue /pixxel is your one-stop solution.`;
  const paragraph2 = `we are your complete solution whether you are just starting your business, looking to grow, or want to reach the world. our development team is ready to cover your needs for websites, mobile apps, or a custom software integrated with hardware for your place. meanwhile, our media department can handle all of your promotional needs, including brand graphics, logo, brochure, stationary, a tv commercial, corporate video, or even a complete branding overhaul.`;

  const words1 = paragraph1.split(' ');
  const words2 = paragraph2.split(' ');
  const totalWords = words1.length + words2.length;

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

  const bgGreen = theme === 'light' ? '#43be52' : '#00FF00';
  const textColor = theme === 'light' ? '#ffffff' : '#000000';
  const subtextColor = theme === 'light' ? 'rgba(255, 255, 255, 0.75)' : 'rgba(0, 0, 0, 0.75)';
  const gridLineColor = theme === 'light' ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.1)';
  const borderBottomColor = theme === 'light' ? 'rgba(255, 255, 255, 0.15)' : 'rgba(0, 0, 0, 0.1)';

  return (
    <>
      <style>{`
        .brand-banner-section {
          padding: 160px 48px;
        }
        .brand-manifesto-section {
          padding: 48px 48px;
          gap: 24px;
        }
        .brand-text-p {
          font-size: clamp(16px, 2.1vw, 27px);
          row-gap: 6px;
        }
        .brand-text-small {
          font-size: 13px;
          line-height: 1.65;
        }
        
        @media (max-width: 768px) {
          .brand-banner-section {
            padding: 60px 20px !important;
          }
          .brand-manifesto-section {
            padding: 32px 20px !important;
            gap: 12px !important;
          }
          .brand-text-p {
            font-size: 11.5px !important;
            line-height: 1.3 !important;
            row-gap: 4px !important;
          }
          .brand-text-small {
            font-size: 9.5px !important;
            line-height: 1.4 !important;
          }
        }
      `}</style>
      {/* SECTION 1: Massive Bold Static Brand Hero (the/ rogue pixxel) */}
      <section 
        className="brand-banner-section"
        style={{
          width: '100%',
          background: bgGreen,
          boxSizing: 'border-box',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-start',
          borderBottom: `1px solid ${borderBottomColor}`,
          position: 'relative',
          transition: 'background-color 0.3s ease'
        }}
      >
        {/* Decorative grid overlay */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          opacity: 0.08,
          backgroundImage: `linear-gradient(${gridLineColor} 1px, transparent 1px), linear-gradient(90deg, ${gridLineColor} 1px, transparent 1px)`,
          backgroundSize: '40px 40px',
          pointerEvents: 'none'
        }} />

        <div style={{
          maxWidth: '1600px',
          width: '100%',
          margin: '0 auto',
          textAlign: 'left',
          position: 'relative',
          zIndex: 2
        }}>
          {/* Section Indicator */}
          <span style={{
            fontFamily: 'monospace',
            fontSize: 'clamp(14px, 1.8vw, 20px)',
            color: subtextColor,
            display: 'block',
            marginBottom: '28px',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            fontWeight: 'bold'
          }}>
            // Who we are?
          </span>
          <h2 style={{
            fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
            fontSize: 'clamp(4.5rem, 16vw, 16rem)', // Massive brand statement
            fontWeight: 900,
            lineHeight: 0.82,
            letterSpacing: '-0.06em',
            color: textColor,
            margin: 0,
            textTransform: 'lowercase',
            wordBreak: 'break-word',
            fontStyle: 'normal'
          }}>
            the/
            <br />
            rogue pixxel
          </h2>
        </div>
      </section>

      {/* SECTION 2: Pinned Scroll-to-Reveal Brand Manifesto */}
      <section 
        ref={containerRef}
        style={{
          position: 'relative',
          width: '100%',
          height: '220vh', // Smooth pacing scroll track
          background: 'transparent'
        }}
      >
        <div 
          className="brand-manifesto-section"
          style={{
            position: 'sticky',
            top: 0,
            left: 0,
            width: '100%',
            height: '100vh',
            background: bgGreen,
            boxSizing: 'border-box',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            borderBottom: `1px solid ${borderBottomColor}`,
            transition: 'background-color 0.3s ease'
          }}
        >
          {/* Decorative grid overlay */}
          <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            opacity: 0.08,
            backgroundImage: `linear-gradient(${gridLineColor} 1px, transparent 1px), linear-gradient(90deg, ${gridLineColor} 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
            pointerEvents: 'none'
          }} />

          <div className="brand-manifesto-section" style={{
            maxWidth: '1350px',
            width: '100%',
            margin: '0 auto',
            textAlign: 'left',
            position: 'relative',
            zIndex: 2,
            display: 'flex',
            flexDirection: 'column',
            boxSizing: 'border-box'
          }}>
            {/* Scroll Reveal Paragraphs */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 'inherit',
              boxSizing: 'border-box'
            }}>
              {/* Paragraph 1 */}
              <p className="brand-text-p" style={{
                fontWeight: 800,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                letterSpacing: '-0.04em',
                margin: 0,
                color: textColor,
                flexWrap: 'wrap',
                display: 'flex',
                columnGap: '8px'
              }}>
                {words1.map((word, idx) => {
                  const globalIdx = idx;
                  const range = 0.75;
                  const start = (globalIdx / totalWords) * range;
                  const end = start + 0.15;
                  
                  let wordOpacity = 0.22;
                  if (progress >= start) {
                    const wordProgress = (progress - start) / (end - start);
                    wordOpacity = 0.22 + Math.min(1, Math.max(0, wordProgress)) * (1.0 - 0.22);
                  }

                  const hasSlash = word.startsWith('/');
                  const wordText = hasSlash ? word.substring(1) : word;

                  return (
                    <span 
                      key={idx}
                      style={{
                        color: textColor,
                        opacity: wordOpacity,
                        transition: 'opacity 0.05s ease-out',
                        display: 'inline-flex',
                        alignItems: 'center'
                      }}
                    >
                      {hasSlash && <span style={{ marginRight: '1px', fontWeight: 800 }}>/</span>}
                      {wordText}
                    </span>
                  );
                })}
              </p>

              {/* Paragraph 2 */}
              <p className="brand-text-p" style={{
                fontWeight: 800,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                letterSpacing: '-0.04em',
                margin: 0,
                color: textColor,
                flexWrap: 'wrap',
                display: 'flex',
                columnGap: '8px'
              }}>
                {words2.map((word, idx) => {
                  const globalIdx = words1.length + idx;
                  const range = 0.75;
                  const start = (globalIdx / totalWords) * range;
                  const end = start + 0.15;
                  
                  let wordOpacity = 0.22;
                  if (progress >= start) {
                    const wordProgress = (progress - start) / (end - start);
                    wordOpacity = 0.22 + Math.min(1, Math.max(0, wordProgress)) * (1.0 - 0.22);
                  }

                  const hasSlash = word.startsWith('/');
                  const wordText = hasSlash ? word.substring(1) : word;

                  return (
                    <span 
                      key={idx}
                      style={{
                        color: textColor,
                        opacity: wordOpacity,
                        transition: 'opacity 0.05s ease-out',
                        display: 'inline-flex',
                        alignItems: 'center'
                      }}
                    >
                      {hasSlash && <span style={{ marginRight: '1px', fontWeight: 800 }}>/</span>}
                      {wordText}
                    </span>
                  );
                })}
              </p>
            </div>

            {/* Paragraph 3 - Static and smaller as requested */}
            <div style={{ maxWidth: '1000px', marginTop: '4px' }}>
              <p className="brand-text-small" style={{
                fontFamily: 'monospace',
                color: theme === 'light' ? 'rgba(255, 255, 255, 0.85)' : 'rgba(0, 0, 0, 0.75)',
                margin: 0,
                letterSpacing: '0.01em',
                opacity: 0.9
              }}>
                From startup to retail Businesses to Educational establishments, charities to and e-commerce. We helped a number of organizations in shaping the digital transformation. For every proposition, we always focus on the client’s individual needs and strive to achieve something that we are proud to put our names to.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
