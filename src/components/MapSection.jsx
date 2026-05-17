import React from 'react';

export default function MapSection({ theme }) {
  const borderColor = theme === 'light' ? 'rgba(67, 190, 82, 0.15)' : 'rgba(0, 255, 0, 0.15)';
  const neonGreen = '#00FF00';

  return (
    <section id="map-radar" style={{
      width: '100%',
      height: '600px',
      position: 'relative',
      overflow: 'hidden',
      borderTop: `1px solid ${borderColor}`,
      borderBottom: `1px solid ${borderColor}`,
      background: '#050505'
    }}>
      
      {/* Map Overlay to prevent scrolling hijacking and add tint */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0, bottom: 0,
        background: 'rgba(0, 255, 0, 0.03)',
        pointerEvents: 'none',
        zIndex: 2
      }} />

      {/* Embedded Google Map with Hacker Filter */}
      <div style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        zIndex: 1,
        // Invert turns light to dark. Grayscale removes original colors. Contrast boosts roads.
        filter: 'invert(100%) grayscale(100%) contrast(130%) brightness(80%)'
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
        <div style={{ position: 'absolute', width: '200px', height: '1px', background: 'rgba(0,255,0,0.2)' }} />
        <div style={{ position: 'absolute', width: '1px', height: '200px', background: 'rgba(0,255,0,0.2)' }} />
        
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
          0% {
            transform: scale(0.5);
            opacity: 1;
          }
          100% {
            transform: scale(3.5);
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}
