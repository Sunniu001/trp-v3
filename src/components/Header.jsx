import { useState } from 'react';
import { Sun, Moon, ArrowRight, X } from 'lucide-react';

export default function Header({ activeSection, setActiveSection, theme, setTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const overlayBg = theme === 'light' ? '#ffffff' : '#000000';
  const overlayTextColor = theme === 'light' ? '#000000' : '#ffffff';
  const overlayTextMuted = theme === 'light' ? 'rgba(0, 0, 0, 0.6)' : 'rgba(255, 255, 255, 0.6)';
  const overlayBorder = theme === 'light' ? 'rgba(0, 0, 0, 0.12)' : 'rgba(255, 255, 255, 0.15)';

  const navItems = [
    { label: '/work', id: 'portfolio' },
    { label: '/services', id: 'services' },
    { label: '/about', id: 'about' },
  ];

  const handleNavClick = (id) => {
    setMenuOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      // Smooth scroll using Lenis if active, otherwise fallback to native
      if (window.lenisInstance) {
        window.lenisInstance.scrollTo(element, { duration: 1.2 });
      } else {
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    }
  };

  const headerBg = theme === 'light' 
    ? 'linear-gradient(180deg, rgba(238, 247, 240, 0.7) 0%, rgba(228, 242, 230, 0.5) 100%)' 
    : 'linear-gradient(180deg, rgba(16, 28, 18, 0.75) 0%, rgba(10, 20, 12, 0.55) 100%)';

  const borderBottom = theme === 'light' 
    ? '1px solid rgba(255, 255, 255, 0.8)' 
    : '1px solid rgba(255, 255, 255, 0.08)';

  const boxShadow = theme === 'light'
    ? '0 8px 32px 0 rgba(0, 0, 0, 0.02), inset 0 1px 0 0 rgba(255, 255, 255, 0.9)'
    : '0 8px 32px 0 rgba(0, 0, 0, 0.2), inset 0 1px 0 0 rgba(255, 255, 255, 0.15)';

  return (
    <>
      {/* Floating Sticky Apple Liquid Glass Header */}
      <header style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 900,
        height: '76px',
        padding: '0 clamp(16px, 4vw, 48px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: headerBg,
        borderBottom: borderBottom,
        boxShadow: boxShadow,
        backdropFilter: 'blur(14px) saturate(160%) contrast(98%)',
        WebkitBackdropFilter: 'blur(14px) saturate(160%) contrast(98%)',
        boxSizing: 'border-box',
        transition: 'background-color 0.3s, border-color 0.3s, box-shadow 0.3s'
      }} className="montone-navbar">
        
        {/* Left: Official stacked brand logo from logo.webp */}
        <a href="#home" onClick={(e) => { e.preventDefault(); handleNavClick('home'); }} style={{
          textDecoration: 'none',
          display: 'flex',
          alignItems: 'center',
          zIndex: 901
        }}>
          <img 
            src="/logo.webp" 
            alt="rogue/pixxel" 
            style={{
              height: '42px',
              width: 'auto',
              objectFit: 'contain',
              display: 'block',
              filter: theme === 'light' 
                ? 'contrast(1.1) brightness(0.95)' 
                : 'invert(1) hue-rotate(180deg) brightness(1.2) contrast(1.1)',
              transition: 'filter 0.3s ease'
            }}
          />
        </a>

        {/* Right side: Theme Switcher Capsule Toggle + Hamburger Menu */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', zIndex: 901 }}>
          
          {/* Capsule Toggle directly in Header */}
          <div style={{
            display: 'flex',
            background: theme === 'light' ? 'rgba(0, 0, 0, 0.05)' : 'rgba(255, 255, 255, 0.05)',
            border: theme === 'light' ? '1px solid rgba(0, 0, 0, 0.08)' : '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: '50px',
            padding: '2px',
            width: '136px',
            height: '32px',
            boxSizing: 'border-box',
            cursor: 'pointer',
            transition: 'all 0.3s'
          }}
          onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
          title="Toggle Light/Dark Theme"
          >
            {/* Light option */}
            <div style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              fontSize: '9px',
              fontWeight: 700,
              fontFamily: 'sans-serif',
              borderRadius: '50px',
              transition: 'all 0.2s',
              color: theme === 'light' ? '#ffffff' : 'rgba(255, 255, 255, 0.5)',
              background: theme === 'light' ? '#43be52' : 'transparent',
              boxShadow: theme === 'light' ? '0 2px 8px rgba(67, 190, 82, 0.25)' : 'none'
            }}>
              <Sun size={10} /> LIGHT
            </div>

            {/* Dark option */}
            <div style={{
              flex: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '4px',
              fontSize: '9px',
              fontWeight: 700,
              fontFamily: 'sans-serif',
              borderRadius: '50px',
              transition: 'all 0.2s',
              color: theme === 'dark' ? '#000000' : 'rgba(255, 255, 255, 0.5)',
              background: theme === 'dark' ? '#00FF00' : 'transparent',
              boxShadow: theme === 'dark' ? '0 2px 8px rgba(0, 255, 0, 0.25)' : 'none'
            }}>
              <Moon size={10} /> DARK
            </div>
          </div>

          {/* Premium custom two-bar hamburger button matching montone.studio */}
          <button
            onClick={() => setMenuOpen(true)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '6px 0',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
              alignItems: 'flex-end'
            }}
            title="Open Menu"
          >
            <span style={{
              display: 'block',
              width: '28px',
              height: '2px',
              background: theme === 'light' ? '#000000' : '#ffffff',
              borderRadius: '2px',
              transition: 'background-color 0.3s'
            }} />
            <span style={{
              display: 'block',
              width: '20px',
              height: '2px',
              background: theme === 'light' ? '#43be52' : '#00FF00',
              borderRadius: '2px',
              transition: 'background-color 0.3s'
            }} />
          </button>
        </div>
      </header>

      {/* Full-Screen Dynamic B&W Overlay Menu matching Screenshot 2 */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          background: overlayBg,
          zIndex: 1000,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '64px 80px',
          boxSizing: 'border-box',
          animation: 'fade-in 0.3s ease-out forwards'
        }}>
          
          {/* Top Right: X CLOSE button matching Screenshot 2 */}
          <button
            onClick={() => setMenuOpen(false)}
            style={{
              position: 'absolute',
              top: '40px',
              right: '48px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              color: overlayTextColor,
              fontFamily: 'monospace',
              fontSize: '12px',
              fontWeight: 600,
              letterSpacing: '0.15em',
              textTransform: 'uppercase'
            }}
            className="menu-close-btn"
          >
            <X size={14} /> CLOSE
          </button>

          {/* Left / Center: Huge Navigation Links matching Screenshot 2 */}
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            height: '100%',
            maxWidth: '1200px',
            margin: '0 auto',
            width: '100%'
          }}>
            
            {/* Nav list block */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', marginTop: '8vh' }}>
              <ul style={{
                listStyle: 'none',
                padding: 0,
                margin: 0,
                display: 'flex',
                flexDirection: 'column',
                gap: '8px'
              }}>
                {navItems.map((item, idx) => (
                  <li key={item.id} style={{
                    animation: 'slide-up 0.45s ease-out both',
                    animationDelay: `${idx * 0.08}s`
                  }}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => { e.preventDefault(); handleNavClick(item.id); }}
                      style={{
                        fontSize: 'clamp(52px, 7vw, 92px)',
                        fontWeight: 300,
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        color: overlayTextColor,
                        textDecoration: 'none',
                        textTransform: 'lowercase',
                        letterSpacing: '-0.03em',
                        lineHeight: 1.05,
                        display: 'inline-block',
                        position: 'relative'
                      }}
                      className="overlay-nav-link"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>

              {/* Let's connect → matching Screenshot 2 */}
              <div style={{
                marginTop: '20px',
                animation: 'slide-up 0.45s ease-out both',
                animationDelay: '0.24s'
              }}>
                <a
                  href="#contact"
                  onClick={(e) => { e.preventDefault(); handleNavClick('contact'); }}
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    fontFamily: "'Plus Jakarta Sans', sans-serif",
                    color: overlayTextColor,
                    textDecoration: 'underline',
                    textUnderlineOffset: '8px',
                    textDecorationThickness: '2px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}
                  className="overlay-connect-cta"
                >
                  Let's connect <ArrowRight size={18} className="arrow-icon" style={{ transition: 'transform 0.2s' }} />
                </a>
              </div>
            </div>

            {/* Bottom Section */}
            <div style={{
              display: 'flex',
              justifyContent: 'flex-start',
              borderTop: `1px solid ${overlayBorder}`,
              paddingTop: '24px',
              animation: 'slide-up 0.45s ease-out both',
              animationDelay: '0.32s'
            }}>
              <span style={{
                color: overlayTextMuted,
                fontFamily: 'monospace',
                fontSize: '11px',
                letterSpacing: '0.05em'
              }}>
                © {new Date().getFullYear()} rogue/pixxel • Ranchi, IN
              </span>
            </div>

          </div>

        </div>
      )}

      {/* Styled helper rules */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .menu-close-btn {
          transition: color 0.2s;
        }
        .light-theme .menu-close-btn:hover {
          color: #43be52 !important;
        }
        .dark-theme .menu-close-btn:hover {
          color: #00FF00 !important;
        }

        .overlay-nav-link {
          transition: color 0.3s ease;
        }
        .overlay-nav-link::after {
          content: '';
          position: absolute;
          bottom: 6px;
          left: 0;
          height: 4px;
          width: 0;
          transition: width 0.3s ease;
        }
        .light-theme .overlay-nav-link::after {
          background: #43be52;
        }
        .dark-theme .overlay-nav-link::after {
          background: #00FF00;
        }
        .light-theme .overlay-nav-link:hover {
          color: #43be52 !important;
        }
        .dark-theme .overlay-nav-link:hover {
          color: #00FF00 !important;
        }
        .overlay-nav-link:hover::after {
          width: 100%;
        }

        .overlay-connect-cta {
          transition: color 0.3s ease;
        }
        .light-theme .overlay-connect-cta:hover {
          color: #43be52 !important;
        }
        .dark-theme .overlay-connect-cta:hover {
          color: #00FF00 !important;
        }
        .overlay-connect-cta:hover .arrow-icon {
          transform: translateX(6px);
        }
        
        @media (max-width: 600px) {
          .montone-navbar {
            padding: 24px !important;
          }
        }
      `}</style>
    </>
  );
}
