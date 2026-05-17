import React from 'react';

export default function MeetUsSection({ theme }) {
  const borderColor = theme === 'light' ? 'rgba(67, 190, 82, 0.15)' : 'rgba(0, 255, 0, 0.1)';
  const accentGreen = theme === 'light' ? '#43be52' : '#00FF00';

  return (
    <section id="meet-us" style={{
      width: '100%',
      padding: '80px 0 0 0',
      boxSizing: 'border-box',
      background: 'transparent',
      borderTop: `1px solid ${borderColor}`,
      position: 'relative'
    }}>
      <div style={{
        maxWidth: '1600px',
        width: '100%',
        margin: '0 auto',
        padding: '0 clamp(16px, 4vw, 48px)',
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box'
      }}>
        
        {/* Section Header - Left Aligned (Matching Service Pillars exactly) */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          textAlign: 'left',
          paddingBottom: '32px',
          borderBottom: `1px solid ${borderColor}`,
          marginBottom: '40px'
        }}>
          <span style={{
            fontFamily: 'monospace',
            fontSize: '11px',
            color: accentGreen,
            display: 'block',
            marginBottom: '8px',
            letterSpacing: '0.1em'
          }}>
            // MEET US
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
              meet us.
            </h2>
            <p style={{
              fontFamily: 'monospace',
              fontSize: '11px',
              color: 'var(--ink-soft)',
              maxWidth: '360px',
              margin: 0,
              lineHeight: 1.5,
              textTransform: 'lowercase'
            }}>
              let your imagination meet our tech creativity.
            </p>
          </div>
        </div>



      </div>
    </section>
  );
}
