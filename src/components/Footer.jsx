import React from 'react';

const FacebookIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="var(--ink)" stroke="none">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const TwitterIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="var(--ink)" stroke="none">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
  </svg>
);

const LinkedinIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="var(--ink)" stroke="none">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const InstagramIcon = ({ size = 20 }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);

export default function Footer({ theme }) {
  const isLight = theme === 'light';
  
  // Base colors that adapt to theme
  const bg = 'transparent';
  const textPrimary = 'var(--ink)';
  const textSecondary = 'var(--ink-body)';
  const borderCol = 'var(--border-color)';

  return (
    <footer style={{
      width: '100%',
      background: bg,
      color: textPrimary,
      padding: '60px 0 40px',
      position: 'relative',
      zIndex: 2,
      fontFamily: 'var(--font-body)'
    }}>
      <div style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '0 5vw',
        display: 'flex',
        flexDirection: 'column',
        gap: '40px'
      }}>
        
        {/* Top Section */}
        <div>
          <h2 style={{
            fontSize: '2rem',
            fontWeight: 500,
            marginBottom: '20px',
            fontFamily: 'var(--font-heading)',
            letterSpacing: '-0.02em'
          }}>
            Things We Did until Now
          </h2>
          
          <div style={{ width: '100%', height: '1px', background: borderCol, marginBottom: '40px' }} />

          {/* Three Columns Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
            gap: '40px'
          }}>
            
            {/* Development */}
            <div>
              <h3 style={{
                color: 'var(--brand)',
                fontSize: '1.25rem',
                fontWeight: 600,
                marginBottom: '20px'
              }}>
                Development
              </h3>
              <div style={{ display: 'flex', gap: '24px' }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', flex: 1 }}>
                  <li>Websites</li>
                  <li>Web Application</li>
                  <li>Custom Cloud Based Solutions</li>
                </ul>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', flex: 1 }}>
                  <li>Mobile Application</li>
                  <li>E-Commerce</li>
                  <li>Desktop App</li>
                </ul>
              </div>
            </div>

            {/* Media */}
            <div>
              <h3 style={{
                color: 'var(--brand)',
                fontSize: '1.25rem',
                fontWeight: 600,
                marginBottom: '20px'
              }}>
                Media
              </h3>
              <div style={{ display: 'flex', gap: '24px' }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', flex: 1 }}>
                  <li>Brochures</li>
                  <li>Letterhead</li>
                  <li>Real Estate Brochure</li>
                  <li>Product Label</li>
                </ul>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', flex: 1 }}>
                  <li>Logo Designing</li>
                  <li>Product Catalogue</li>
                  <li>Promotional Graphics</li>
                </ul>
              </div>
            </div>

            {/* Marketing */}
            <div>
              <h3 style={{
                color: '#a855f7', // Purple
                fontSize: '1.25rem',
                fontWeight: 600,
                marginBottom: '20px'
              }}>
                Marketing
              </h3>
              <div style={{ display: 'flex', gap: '24px' }}>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', flex: 1 }}>
                  <li>Google Adwords</li>
                  <li>Social Media</li>
                  <li>Social Media Campaigns</li>
                </ul>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.85rem', flex: 1 }}>
                  <li>SEO</li>
                  <li>Offline Campaigns</li>
                </ul>
              </div>
            </div>

          </div>
        </div>

        <div style={{ width: '100%', height: '1px', background: borderCol, marginTop: '20px' }} />

        {/* Bottom Section */}
        <div style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '30px',
          paddingTop: '20px'
        }}>
          
          {/* Left: Brand & Address */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', width: '36px', height: '36px', gap: '1px' }}>
                <div style={{ display: 'flex', flex: 1, gap: '1px' }}>
                  <div style={{ flex: 1, background: '#4ba83d' }}></div>
                  <div style={{ flex: 1, background: '#4ba83d' }}></div>
                </div>
                <div style={{ display: 'flex', flex: 1, gap: '1px' }}>
                  <div style={{ flex: 1, background: '#4ba83d' }}></div>
                  <div style={{ flex: 1, background: '#3de02b' }}></div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
                <span style={{ fontSize: '1.1rem', fontWeight: 500, color: textPrimary }}>the,</span>
                <span style={{ fontSize: '1.3rem', fontWeight: 700, color: textPrimary }}>rogue Pixxel</span>
              </div>
            </div>
            <p style={{
              margin: 0,
              fontSize: '0.85rem',
              fontWeight: 600,
              color: textSecondary,
              maxWidth: '300px'
            }}>
              Lajpat Nagar, Near Lala Lajpat Rai School,<br />
              Pundag, Ranchi JH - 834004
            </p>
          </div>

          {/* Center: Copyright & DMCA */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>
              © {new Date().getFullYear()}, All Rights Reserved
            </span>
            <a
              href="https://www.dmca.com/Protection/Status.aspx?ID=69e61d15-b300-4396-b622-bb9030f5c34b&refurl=https://theroguepixxel.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
              display: 'inline-flex',
              alignItems: 'center',
              background: '#4ade80',
              color: '#000',
              padding: '2px 8px',
              borderRadius: '2px',
              fontSize: '0.7rem',
              fontWeight: 800,
              letterSpacing: '0.05em',
              textDecoration: 'none'
            }}>
              DMCA <span style={{ background: '#fff', color: '#4ade80', borderRadius: '50%', width: '12px', height: '12px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', margin: '0 4px', fontSize: '8px' }}>P</span> PROTECTED
            </a>
          </div>

          {/* Right: Social & Made In */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '20px' }}>
            <div style={{ display: 'flex', gap: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <FacebookIcon />
                <span style={{ fontSize: '0.7rem', fontWeight: 500 }}>Facebook</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <TwitterIcon />
                <span style={{ fontSize: '0.7rem', fontWeight: 500 }}>Twitter</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <LinkedinIcon />
                <span style={{ fontSize: '0.7rem', fontWeight: 500 }}>LinkedIn</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                <InstagramIcon />
                <span style={{ fontSize: '0.7rem', fontWeight: 500 }}>Instagram</span>
              </div>
            </div>
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>
              Made with <span style={{ color: '#4ade80' }}>💚</span> in Ranchi
            </span>
          </div>

        </div>
      </div>
    </footer>
  );
}
