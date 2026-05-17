import { useEffect, useRef } from 'react';

export default function InteractivePixelBackground({ theme }) {
  const glowRef = useRef(null);
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const glow = glowRef.current;
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!glow || !dot || !ring) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let glowX = mouseX;
    let glowY = mouseY;
    let glowVisible = false;
    let animationFrameId;
    const handleMouseMove = (e) => {
      // Ignore dummy window-leave boundary events at exact (0,0) coordinates
      if (e.clientX === 0 && e.clientY === 0) return;

      mouseX = e.clientX;
      mouseY = e.clientY;

      // Dynamic Green Section Contrast Detection
      const hoveredElement = document.elementFromPoint(mouseX, mouseY);
      const isOverGreen = hoveredElement && hoveredElement.closest('.green-section-cursor');
      if (isOverGreen) {
        dot.classList.add('on-green');
        ring.classList.add('on-green');
        glow.classList.add('on-green');
      } else {
        dot.classList.remove('on-green');
        ring.classList.remove('on-green');
        glow.classList.remove('on-green');
      }

      if (!glowVisible) {
        glowX = mouseX;
        glowY = mouseY;
        glowVisible = true;
        glow.style.opacity = '1';
        dot.style.opacity = '1';
        ring.style.opacity = '1';
      }
    };

    const handleMouseLeave = () => {
      glow.style.opacity = '0';
      dot.style.opacity = '0';
      ring.style.opacity = '0';
      glowVisible = false;
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (!target) return;
      
      const isInteractive = 
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.tagName === 'INPUT' ||
        target.tagName === 'SELECT' ||
        target.tagName === 'TEXTAREA' ||
        target.closest('a') ||
        target.closest('button') ||
        target.closest('.interactive-hover') ||
        target.closest('[role="button"]');

      if (isInteractive) {
        ring.classList.add('hovered');
        dot.classList.add('hovered');
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      if (!target) return;
      
      ring.classList.remove('hovered');
      dot.classList.remove('hovered');
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mouseout', handleMouseOut);

    const tickGlow = () => {
      if (glowVisible) {
        // Smooth easing trail (0.06 matching montone.studio exactly)
        glowX += (mouseX - glowX) * 0.06;
        glowY += (mouseY - glowY) * 0.06;

        // Center the glow circle (600x600 size means subtracting 300px offset)
        glow.style.transform = `translate3d(${glowX - 300}px, ${glowY - 300}px, 0)`;

        // Snappy instant response for the solid inner dot (diameter 8px, subtract 4px)
        const isDotHovered = dot.classList.contains('hovered');
        dot.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0) scale(${isDotHovered ? 0 : 1})`;

        // Smooth eased trail for the concentric outer ring (diameter 32px, subtract 16px)
        const isRingHovered = ring.classList.contains('hovered');
        ring.style.transform = `translate3d(${glowX - 16}px, ${glowY - 16}px, 0) scale(${isRingHovered ? 1.6 : 1})`;
      }

      animationFrameId = requestAnimationFrame(tickGlow);
    };

    tickGlow();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mouseout', handleMouseOut);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* 1. Broad Ambient Glow */}
      <div
        ref={glowRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '600px',
          height: '600px',
          borderRadius: '50%',
          background: theme === 'light'
            ? 'radial-gradient(circle, rgba(67, 190, 82, 0.16) 0%, rgba(67, 190, 82, 0.05) 45%, transparent 70%)'
            : 'radial-gradient(circle, rgba(0, 255, 0, 0.2) 0%, rgba(0, 255, 0, 0.06) 45%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 1,
          opacity: 0,
          willChange: 'transform, opacity',
          transition: 'opacity 0.6s ease',
        }}
        className="cursor-glow-trail"
      />

      {/* 2. Snappy Inner Solid Dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '8px',
          height: '8px',
          borderRadius: '50%',
          backgroundColor: theme === 'light' ? '#43be52' : '#00FF00',
          pointerEvents: 'none',
          zIndex: 99999,
          opacity: 0,
          willChange: 'transform, opacity',
          transition: 'opacity 0.3s ease, background-color 0.3s ease',
        }}
        className="cursor-dot"
      />

      {/* 3. Eased Concentric Outer Ring */}
      <div
        ref={ringRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          border: theme === 'light' ? '1.5px solid #43be52' : '1.5px solid #00FF00',
          pointerEvents: 'none',
          zIndex: 99998,
          opacity: 0,
          willChange: 'transform, opacity',
          transition: 'opacity 0.3s ease, border-color 0.3s ease, background-color 0.2s ease, transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="cursor-ring"
      />
      <style>{`
        /* High-contrast overrides when hovering the custom green showcase section */
        .cursor-dot.on-green {
          background-color: ${theme === 'light' ? '#ffffff' : '#000000'} !important;
        }
        .cursor-ring.on-green {
          border-color: ${theme === 'light' ? '#ffffff' : '#000000'} !important;
        }
        .cursor-glow-trail.on-green {
          background: ${theme === 'light'
            ? 'radial-gradient(circle, rgba(255, 255, 255, 0.3) 0%, rgba(255, 255, 255, 0.08) 45%, transparent 70%)'
            : 'radial-gradient(circle, rgba(0, 0, 0, 0.35) 0%, rgba(0, 0, 0, 0.1) 45%, transparent 70%)'} !important;
        }
      `}</style>
    </>
  );
}
