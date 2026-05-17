import { useState, useEffect } from 'react';
import { Code, Palette, Megaphone, Check, Monitor, Smartphone, Layout, ShoppingBag, Eye, ShieldCheck, Film, Compass, Globe, Layers, BarChart, Server, TrendingUp, Users, Heart, Award, ArrowUpRight } from 'lucide-react';

export default function ServicePillars({ theme }) {
  // We Develop Sliding Words State
  const [index, setIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const words = [
    'web app',
    'websites',
    'mobile app',
    'interfaces',
    'e commerce'
  ];

  // We Design Sliding Words State
  const [designIndex, setDesignIndex] = useState(0);
  const [isDesignTransitioning, setIsDesignTransitioning] = useState(false);

  const designWords = [
    'Videos',
    'Graphics',
    'Arch Viz',
    'Brochure',
    'Corporate Videos'
  ];

  // We Promote Sliding Words State
  const [promoteIndex, setPromoteIndex] = useState(0);
  const [isPromoteTransitioning, setIsPromoteTransitioning] = useState(false);

  const promoteWords = [
    'You',
    'Social Media',
    'Product Launch',
    'Brands',
    'Website',
    'Events'
  ];

  // Slot words interval (We Develop)
  useEffect(() => {
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setIndex((prevIndex) => (prevIndex + 1) % words.length);
        setIsTransitioning(false);
      }, 250);
    }, 3200);

    return () => clearInterval(interval);
  }, []);

  // Slot words interval (We Design)
  useEffect(() => {
    const interval = setInterval(() => {
      setIsDesignTransitioning(true);
      setTimeout(() => {
        setDesignIndex((prevIndex) => (prevIndex + 1) % designWords.length);
        setIsDesignTransitioning(false);
      }, 250);
    }, 3500);

    return () => clearInterval(interval);
  }, []);

  // Slot words interval (We Promote)
  useEffect(() => {
    const interval = setInterval(() => {
      setIsPromoteTransitioning(true);
      setTimeout(() => {
        setPromoteIndex((prevIndex) => (prevIndex + 1) % promoteWords.length);
        setIsPromoteTransitioning(false);
      }, 250);
    }, 3800);

    return () => clearInterval(interval);
  }, []);

  const pillars = [
    {
      id: 'websites',
      title: 'Websites',
      icon: Globe,
      color: theme === 'light' ? '#43be52' : '#00FF00',
      description: 'We code fast, eye-catching websites optimized for every pixel and search bots, using smart technology and creative design, making us a leading website development agency in Ranchi.',
      specs: [
        'React & Next.js',
        'Lighthouse 100 Score',
        'Fluid Transitions',
        'Semantic SEO Rank'
      ]
    },
    {
      id: 'mobile-apps',
      title: 'Mobile Applications',
      icon: Smartphone,
      color: theme === 'light' ? '#43be52' : '#00FF00',
      description: "Leveraging cross-platform technologies, we design user-friendly mobile applications, providing cost-effective solutions that enhance your brand's reach in Ranchi, Jharkhand, and beyond.",
      specs: [
        'iOS & Android Native',
        'React Native Engines',
        'Gesture Pathway UX',
        'Haptic Triggers'
      ]
    },
    {
      id: 'web-apps',
      title: 'Web App',
      icon: Server,
      color: theme === 'light' ? '#43be52' : '#00FF00',
      description: 'We help you sidestep app store lineups by delivering robust mobile-like experiences through web applications.',
      specs: [
        'Custom System Portals',
        'Secure API Nodes',
        'Real-time Dashboards',
        'Offline Support'
      ]
    },
    {
      id: 'e-commerce',
      title: 'E-Commerce Solutions',
      icon: ShoppingBag,
      color: theme === 'light' ? '#43be52' : '#00FF00',
      description: 'Get standardized, scalable, lucrative, and pixel-optimized E-commerce solutions from our skilled team in Ranchi. Our user-friendly platforms consistently drive conversions, shaping the future of e-commerce in Jharkhand.',
      specs: [
        'Stripe payment Dev',
        'Automated Invoicing',
        'Faceted Navigation',
        'Catalog Engines'
      ]
    },
    {
      id: 'office-automation',
      title: 'Office Automation',
      icon: Layers,
      color: theme === 'light' ? '#43be52' : '#00FF00',
      description: 'We offer custom business solutions for efficient office management and daily task automation, reinforcing our status as a reliable digital transformation partner in Ranchi.',
      specs: [
        'Workflow Automation',
        'SMS & Email Triggers',
        'System Databases',
        'Admin Analytics'
      ]
    }
  ];

  const designPillars = [
    {
      id: 'branding',
      title: 'Branding',
      icon: Palette,
      color: theme === 'light' ? '#43be52' : '#00FF00',
      description: 'We blend creativity with corporate goals, working closely with Ranchi-based businesses to develop genuine and authentic brands.',
      specs: [
        'Brand Identity Guidelines',
        'Corporate Vector Assets',
        'Logo & Custom Marks',
        'Authentic Storytelling'
      ]
    },
    {
      id: 'promotional-video',
      title: 'Promotional Video',
      icon: Film,
      color: theme === 'light' ? '#43be52' : '#00FF00',
      description: 'Our dynamic videos drive brand awareness and engagement, with innovative storytelling that encapsulates the essence of your business.',
      specs: [
        'Kinetic Promo Reels',
        'Social Media Awareness',
        'Dynamic Motion Assets',
        'Commercial Storytelling'
      ]
    },
    {
      id: 'arch-viz',
      title: 'Architectural Visualization',
      icon: Compass,
      color: theme === 'light' ? '#43be52' : '#00FF00',
      description: "Create beautiful digital experiences with our architectural visualization services, allowing you and your audience to visualize your vision before it's brought to life.",
      specs: [
        '3D Spatial Modeling',
        'Texture & Light Engines',
        'Virtual Interior Tours',
        'Photorealistic Renders'
      ]
    },
    {
      id: 'catalogue-brochure',
      title: 'Catalogue & Brochure',
      icon: Layers,
      color: theme === 'light' ? '#43be52' : '#00FF00',
      description: 'Understanding the importance of brand resonance, we design catalogues and brochures that effectively showcase your new or upcoming products.',
      specs: [
        'Faceted Product Layouts',
        'Corporate Catalog Decks',
        'Brand Resonance Design',
        'Digital & Print Master Files'
      ]
    }
  ];

  // Exactly 6 We Promote purple cards provided by the user
  const promotePillars = [
    {
      id: 'seo',
      title: 'SEO',
      icon: TrendingUp,
      color: theme === 'light' ? '#8B5CF6' : '#C084FC',
      description: 'With best-in-breed tools and technology, we ensure our clients rank highly in SERP, driving organic traffic for measurable and meaningful growth.',
      specs: [
        'SERP Dominance',
        'Keyword Strategy Audits',
        'Organic Growth Engines',
        'Measurable Performance'
      ]
    },
    {
      id: 'social-media-marketing',
      title: 'Social Media Marketing',
      icon: Users,
      color: theme === 'light' ? '#8B5CF6' : '#C084FC',
      description: 'Beyond mere proliferation and community building, our social media marketing services in Ranchi are about brand recognition and loyalty.',
      specs: [
        'Brand Recognition',
        'Customer Loyalty Loops',
        'Ranchi Geo Ad Campaigns',
        'Dynamic Creative Ads'
      ]
    },
    {
      id: 'content-marketing',
      title: 'Content Marketing',
      icon: Layers,
      color: theme === 'light' ? '#8B5CF6' : '#C084FC',
      description: 'Our content marketing isn’t just about filling up a webpage. We forge connections with brands, grabbing attention and encouraging positive digital word of mouth.',
      specs: [
        'Emotional Connections',
        'Attention-Grabber Copy',
        'Positive Digital Buzz',
        'High-Authority Content'
      ]
    },
    {
      id: 'ppc',
      title: 'PPC',
      icon: ShoppingBag,
      color: theme === 'light' ? '#8B5CF6' : '#C084FC',
      description: 'Specialized in generating maximum profit per click, our PPC services are unmatched in Ranchi.',
      specs: [
        'Max Profit Per Click',
        'Geo-Targeted PPC Ads',
        'Stripe Conversion Hooks',
        'Real-time Bid Analytics'
      ]
    },
    {
      id: 'orm',
      title: 'ORM',
      icon: ShieldCheck,
      color: theme === 'light' ? '#8B5CF6' : '#C084FC',
      description: 'Our ORM services nurture your business presence in the digital world, fostering direct connections with audiences.',
      specs: [
        'Digital Presence Care',
        'Direct Audience Tethers',
        'Sentiment Optimization',
        'Reputation Shields'
      ]
    },
    {
      id: 'web-marketing',
      title: 'Web Marketing',
      icon: Award,
      color: theme === 'light' ? '#8B5CF6' : '#C084FC',
      description: 'We facilitate ongoing brand-customer relationships, helping your business build and grow an ever-increasing audience.',
      specs: [
        'Customer Relationships',
        'Audience Expansion',
        'Sustainable Scaling',
        'Brand Loyalty Portals'
      ]
    }
  ];

  return (
    <section 
      id="services" 
      className="section" 
      style={{ 
        position: 'relative',
        padding: '100px 0',
        background: theme === 'light' ? 'rgba(238, 247, 240, 0.1)' : 'rgba(8, 9, 10, 0.1)',
        borderBottom: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.15)' : '1px solid rgba(0, 255, 0, 0.1)',
      }}
    >
      {/* ========================================== */}
      {/* DEVELOP SECTION                            */}
      {/* ========================================== */}
      <div className="container" style={{ maxWidth: '1600px', margin: '0 auto', padding: '0 clamp(16px, 4vw, 48px)', boxSizing: 'border-box' }}>
        
        {/* Section Header - Left Aligned */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          textAlign: 'left',
          paddingBottom: '32px',
          borderBottom: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.15)' : '1px solid rgba(0, 255, 0, 0.1)',
          marginBottom: '40px'
        }}>
          <span style={{
            fontFamily: 'monospace',
            fontSize: '11px',
            color: theme === 'light' ? '#43be52' : '#00FF00',
            display: 'block',
            marginBottom: '8px',
            letterSpacing: '0.1em'
          }}>
            // CAPABILITIES CATALOGUE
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
              what we do.
            </h2>
            <p style={{
              fontFamily: 'monospace',
              fontSize: '11px',
              color: 'var(--ink-soft)',
              maxWidth: '360px',
              margin: 0,
              lineHeight: 1.5
            }}>
              custom digital solutions designed to position your operations with high security and exceptional speed indexes.
            </p>
          </div>
        </div>

        {/* Dynamic Sliding Headline (Hero Style) */}
        <div style={{
          marginBottom: '32px',
          textAlign: 'left',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start'
        }}>
          <h3 style={{
            fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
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
            <span>we develop</span>
            <span style={{ color: theme === 'light' ? '#43be52' : '#00FF00' }}>/</span>
            
            {/* Animated slot container */}
            <span 
              style={{ 
                color: theme === 'light' ? '#43be52' : '#00FF00', 
                display: 'inline-block',
                transition: 'opacity 0.25s, transform 0.25s',
                willChange: 'transform, opacity'
              }} 
              className={`services-word-slot ${isTransitioning ? 'exit' : 'enter'}`}
            >
              {words[index]}
            </span>
          </h3>
        </div>

        {/* Brand Mission Statement Header and Paragraph */}
        <div style={{
          textAlign: 'left',
          marginBottom: '56px',
          maxWidth: '850px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          boxSizing: 'border-box'
        }}>
          <h4 style={{
            fontFamily: "var(--font-heading)",
            fontSize: 'clamp(1.3rem, 2.5vw, 1.9rem)',
            fontWeight: 800,
            color: 'var(--ink)',
            margin: 0,
            letterSpacing: '-0.02em',
            lineHeight: 1.2
          }}>
            Coding Intentions and Dreams to Reality.
          </h4>
          <p style={{
            fontFamily: 'monospace',
            fontSize: '13px',
            color: theme === 'light' ? '#4b5563' : '#a1a1aa',
            lineHeight: '1.65',
            margin: 0,
            letterSpacing: '0.01em'
          }}>
            We are professional developers ready to shape businesses with digital transformation. With a team of skilled and knowledgeable specialists in a multitude of sectors, our team offers Website, Mobile Apps, and Web Apps so your businesses may connect to its customers via any device.
          </p>
        </div>

        {/* 5-Card Capabilities Grid */}
        <div className="pillars-grid">
          {/* Row 1: First 3 Cards (Span 2) */}
          {pillars.slice(0, 3).map((pillar) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="glass-panel service-card pillar-card-1"
                style={{
                  padding: '40px 32px',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.2)' : '1px solid rgba(0, 255, 0, 0.18)',
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '0px',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <div>
                  {/* Icon & Title */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    marginBottom: '18px'
                  }}>
                    <div style={{
                      color: pillar.color,
                      background: theme === 'light' ? 'rgba(67, 190, 82, 0.08)' : 'rgba(0, 255, 0, 0.06)',
                      padding: '10px',
                      borderRadius: '0px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <IconComp size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--ink)', fontWeight: 800, margin: 0 }}>{pillar.title}</h3>
                  </div>

                  {/* Monospace Paragraph */}
                  <p style={{
                    fontFamily: 'monospace',
                    fontSize: '13px',
                    color: theme === 'light' ? '#4b5563' : '#a1a1aa',
                    lineHeight: '1.6',
                    marginBottom: '24px',
                    margin: 0
                  }}>
                    {pillar.description}
                  </p>
                </div>

                {/* Specs List 2x2 Grid */}
                <div style={{
                  borderTop: theme === 'light' ? '1px solid rgba(0,0,0,0.06)' : '1px solid rgba(255,255,255,0.05)',
                  paddingTop: '18px'
                }}>
                  <ul style={{
                    listStyle: 'none',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '10px',
                    padding: 0,
                    margin: 0
                  }}>
                    {pillar.specs.map((spec, specIdx) => (
                      <li key={specIdx} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '0.8rem',
                        color: 'var(--ink-soft)'
                      }}>
                        <Check size={12} color={pillar.color} />
                        <span style={{ fontFamily: 'monospace' }}>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}

          {/* Row 2: Bottom 2 Cards (Span 3) */}
          {pillars.slice(3, 5).map((pillar, idx) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={pillar.id}
                className={`glass-panel service-card ${idx === 0 ? 'pillar-card-2-first' : 'pillar-card-2-second'}`}
                style={{
                  padding: '40px 32px',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.2)' : '1px solid rgba(0, 255, 0, 0.18)',
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '0px',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <div>
                  {/* Icon & Title */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    marginBottom: '18px'
                  }}>
                    <div style={{
                      color: pillar.color,
                      background: theme === 'light' ? 'rgba(67, 190, 82, 0.08)' : 'rgba(0, 255, 0, 0.06)',
                      padding: '10px',
                      borderRadius: '0px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <IconComp size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--ink)', fontWeight: 800, margin: 0 }}>{pillar.title}</h3>
                  </div>

                  {/* Monospace Paragraph */}
                  <p style={{
                    fontFamily: 'monospace',
                    fontSize: '13px',
                    color: theme === 'light' ? '#4b5563' : '#a1a1aa',
                    lineHeight: '1.6',
                    marginBottom: '24px',
                    margin: 0
                  }}>
                    {pillar.description}
                  </p>
                </div>

                {/* Specs List 2x2 Grid */}
                <div style={{
                  borderTop: theme === 'light' ? '1px solid rgba(0,0,0,0.06)' : '1px solid rgba(255,255,255,0.05)',
                  paddingTop: '18px'
                }}>
                  <ul style={{
                    listStyle: 'none',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '10px',
                    padding: 0,
                    margin: 0
                  }}>
                    {pillar.specs.map((spec, specIdx) => (
                      <li key={specIdx} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '0.8rem',
                        color: 'var(--ink-soft)'
                      }}>
                        <Check size={12} color={pillar.color} />
                        <span style={{ fontFamily: 'monospace' }}>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quote Callout Panel */}
        <div 
          className="glass-panel" 
          style={{
            marginTop: '40px',
            padding: '24px 32px',
            border: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.2)' : '1px solid rgba(0, 255, 0, 0.18)',
            borderLeft: `4px solid ${theme === 'light' ? '#43be52' : '#00FF00'}`,
            background: theme === 'light' ? 'rgba(67, 190, 82, 0.03)' : 'rgba(0, 255, 0, 0.02)',
            borderRadius: '0px',
            textAlign: 'left',
            boxSizing: 'border-box'
          }}
        >
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            fontStyle: 'italic',
            fontWeight: 500,
            color: 'var(--ink)',
            margin: 0,
            lineHeight: 1.5,
            letterSpacing: '-0.01em'
          }}>
            "Websites that are aesthetically appealing and responsive on all devices."
          </p>
        </div>

        {/* ========================================== */}
        {/* HAIRLINE DIVIDER                           */}
        {/* ========================================== */}
        <div style={{
          width: '100%',
          height: '1px',
          background: theme === 'light' ? 'rgba(67, 190, 82, 0.2)' : 'rgba(0, 255, 0, 0.18)',
          margin: '80px 0'
        }} />

        {/* ========================================== */}
        {/* DESIGN SECTION                             */}
        {/* ========================================== */}
        
        {/* Dynamic Sliding Headline (Hero Style) */}
        <div style={{
          marginBottom: '32px',
          textAlign: 'left',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start'
        }}>
          <h3 style={{
            fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            lineHeight: 0.95,
            letterSpacing: '-0.04em',
            color: 'var(--ink)',
            textTransform: 'none', // Set to none to preserve user titlecasing!
            margin: 0,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            gap: '0.15em'
          }}>
            <span>we design</span>
            <span style={{ color: theme === 'light' ? '#43be52' : '#00FF00' }}>/</span>
            
            {/* Animated slot container */}
            <span 
              style={{ 
                color: theme === 'light' ? '#43be52' : '#00FF00', 
                display: 'inline-block',
                transition: 'opacity 0.25s, transform 0.25s',
                willChange: 'transform, opacity'
              }} 
              className={`services-word-slot ${isDesignTransitioning ? 'exit' : 'enter'}`}
            >
              {designWords[designIndex]}
            </span>
          </h3>
        </div>

        {/* Brand Mission Statement Header and Paragraph */}
        <div style={{
          textAlign: 'left',
          marginBottom: '56px',
          maxWidth: '850px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          boxSizing: 'border-box'
        }}>
          <h4 style={{
            fontFamily: "var(--font-heading)",
            fontSize: 'clamp(1.3rem, 2.5vw, 1.9rem)',
            fontWeight: 800,
            color: 'var(--ink)',
            margin: 0,
            letterSpacing: '-0.02em',
            lineHeight: 1.2
          }}>
            Visualizing your Intentions with Innovation.
          </h4>
          <p style={{
            fontFamily: 'monospace',
            fontSize: '13px',
            color: theme === 'light' ? '#4b5563' : '#a1a1aa',
            lineHeight: '1.65',
            margin: 0,
            letterSpacing: '0.01em'
          }}>
            Visualizing ideas with our extremely ingenious and finest graphic design solutions, helping businesses expand their presence and marketability. (styles come and go. Good design is a language, not a style.). We provide unmatched graphic design services in Ranchi, helping businesses enhance marketability.
          </p>
        </div>

        {/* 4-Card Design Grid */}
        <div className="pillars-grid" style={{ marginBottom: '40px' }}>
          {designPillars.map((pillar) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="glass-panel service-card pillar-card-design"
                style={{
                  padding: '40px 32px',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.2)' : '1px solid rgba(0, 255, 0, 0.18)',
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '0px',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <div>
                  {/* Icon & Title */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    marginBottom: '18px'
                  }}>
                    <div style={{
                      color: pillar.color,
                      background: theme === 'light' ? 'rgba(67, 190, 82, 0.08)' : 'rgba(0, 255, 0, 0.06)',
                      padding: '10px',
                      borderRadius: '0px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <IconComp size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--ink)', fontWeight: 800, margin: 0 }}>{pillar.title}</h3>
                  </div>

                  {/* Monospace Paragraph */}
                  <p style={{
                    fontFamily: 'monospace',
                    fontSize: '13px',
                    color: theme === 'light' ? '#4b5563' : '#a1a1aa',
                    lineHeight: '1.6',
                    marginBottom: '24px',
                    margin: 0
                  }}>
                    {pillar.description}
                  </p>
                </div>

                {/* Specs List 2x2 Grid */}
                <div style={{
                  borderTop: theme === 'light' ? '1px solid rgba(0,0,0,0.06)' : '1px solid rgba(255,255,255,0.05)',
                  paddingTop: '18px'
                }}>
                  <ul style={{
                    listStyle: 'none',
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '10px',
                    padding: 0,
                    margin: 0
                  }}>
                    {designPillars.map((p) => p.id === pillar.id && pillar.specs.map((spec, specIdx) => (
                      <li key={specIdx} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '0.8rem',
                        color: 'var(--ink-soft)'
                      }}>
                        <Check size={12} color={pillar.color} />
                        <span style={{ fontFamily: 'monospace' }}>{spec}</span>
                      </li>
                    )))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quote Callout Panel (Design) */}
        <div 
          className="glass-panel" 
          style={{
            marginTop: '40px',
            padding: '24px 32px',
            border: theme === 'light' ? '1px solid rgba(67, 190, 82, 0.2)' : '1px solid rgba(0, 255, 0, 0.18)',
            borderLeft: `4px solid ${theme === 'light' ? '#43be52' : '#00FF00'}`,
            background: theme === 'light' ? 'rgba(67, 190, 82, 0.03)' : 'rgba(0, 255, 0, 0.02)',
            borderRadius: '0px',
            textAlign: 'left',
            boxSizing: 'border-box'
          }}
        >
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            fontStyle: 'italic',
            fontWeight: 500,
            color: 'var(--ink)',
            margin: 0,
            lineHeight: 1.5,
            letterSpacing: '-0.01em'
          }}>
            "Visualizing ideas with our extremely ingenious and finest graphic design solutions."
          </p>
        </div>

        {/* ========================================== */}
        {/* PURPLE HAIRLINE DIVIDER                    */}
        {/* ========================================== */}
        <div style={{
          width: '100%',
          height: '1px',
          background: theme === 'light' ? 'rgba(139, 92, 246, 0.25)' : 'rgba(168, 85, 247, 0.25)',
          margin: '80px 0'
        }} />

        {/* ========================================== */}
        {/* PROMOTE SECTION (PURPLE THEME)             */}
        {/* ========================================== */}
        
        {/* Dynamic Sliding Headline (Hero Style) */}
        <div style={{
          marginBottom: '32px',
          textAlign: 'left',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start'
        }}>
          <h3 style={{
            fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif",
            fontWeight: 800,
            fontSize: 'clamp(1.5rem, 4vw, 2.5rem)',
            lineHeight: 0.95,
            letterSpacing: '-0.04em',
            color: 'var(--ink)',
            textTransform: 'none',
            margin: 0,
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'baseline',
            gap: '0.15em'
          }}>
            <span>we promote</span>
            <span style={{ color: theme === 'light' ? '#8B5CF6' : '#C084FC' }}>/</span>
            
            {/* Animated slot container */}
            <span 
              style={{ 
                color: theme === 'light' ? '#8B5CF6' : '#C084FC', 
                display: 'inline-block',
                transition: 'opacity 0.25s, transform 0.25s',
                willChange: 'transform, opacity'
              }} 
              className={`services-word-slot ${isPromoteTransitioning ? 'exit' : 'enter'}`}
            >
              {promoteWords[promoteIndex]}
            </span>
          </h3>
        </div>

        {/* Brand Mission Statement Header and Paragraph */}
        <div style={{
          textAlign: 'left',
          marginBottom: '56px',
          maxWidth: '850px',
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          boxSizing: 'border-box'
        }}>
          <h4 style={{
            fontFamily: "var(--font-heading)",
            fontSize: 'clamp(1.3rem, 2.5vw, 1.9rem)',
            fontWeight: 800,
            color: 'var(--ink)',
            margin: 0,
            letterSpacing: '-0.02em',
            lineHeight: 1.2
          }}>
            Leveraging martech with ingenuity, ensuring clients be a step ahead.
          </h4>
          <p style={{
            fontFamily: 'monospace',
            fontSize: '13px',
            color: theme === 'light' ? '#4b5563' : '#a1a1aa',
            lineHeight: '1.65',
            margin: 0,
            letterSpacing: '0.01em'
          }}>
            As a leading digital marketing agency in Ranchi, we create dynamic strategies to market your brand, delivering measurable results through smart technology.
          </p>
        </div>

        {/* 6-Card Promote Grid (Purple Theme, 3 per row spanning 2 columns each) */}
        <div className="pillars-grid" style={{ marginBottom: '40px' }}>
          {promotePillars.map((pillar) => {
            const IconComp = pillar.icon;
            return (
              <div
                key={pillar.id}
                className="glass-panel service-card promote-card"
                style={{
                  padding: '40px 32px',
                  textAlign: 'left',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: theme === 'light' ? '1px solid rgba(139, 92, 246, 0.25)' : '1px solid rgba(168, 85, 247, 0.25)',
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '0px',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
              >
                <div>
                  {/* Icon & Title */}
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '14px',
                    marginBottom: '18px'
                  }}>
                    <div style={{
                      color: pillar.color,
                      background: theme === 'light' ? 'rgba(139, 92, 246, 0.08)' : 'rgba(168, 85, 247, 0.06)',
                      padding: '10px',
                      borderRadius: '0px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      <IconComp size={20} />
                    </div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--ink)', fontWeight: 800, margin: 0 }}>{pillar.title}</h3>
                  </div>

                  {/* Monospace Paragraph */}
                  <p style={{
                    fontFamily: 'monospace',
                    fontSize: '13px',
                    color: theme === 'light' ? '#4b5563' : '#a1a1aa',
                    lineHeight: '1.6',
                    margin: 0
                  }}>
                    {pillar.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quote Callout Panel (Promote) */}
        <div 
          className="glass-panel" 
          style={{
            marginTop: '40px',
            padding: '24px 32px',
            border: theme === 'light' ? '1px solid rgba(139, 92, 246, 0.25)' : '1px solid rgba(168, 85, 247, 0.25)',
            borderLeft: `4px solid ${theme === 'light' ? '#8B5CF6' : '#C084FC'}`,
            background: theme === 'light' ? 'rgba(139, 92, 246, 0.03)' : 'rgba(168, 85, 247, 0.02)',
            borderRadius: '0px',
            textAlign: 'left',
            boxSizing: 'border-box'
          }}
        >
          <p style={{
            fontFamily: "var(--font-body)",
            fontSize: 'clamp(1rem, 2vw, 1.25rem)',
            fontStyle: 'italic',
            fontWeight: 500,
            color: 'var(--ink)',
            margin: 0,
            lineHeight: 1.5,
            letterSpacing: '-0.01em'
          }}>
            "Marketing On the wheels of Trends"
          </p>
        </div>

      </div>

      {/* Grid styles */}
      <style>{`
        .pillars-grid {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          gap: 24px;
          box-sizing: border-box;
          width: 100%;
        }
        .pillar-card-1 {
          grid-column: span 2;
        }
        .pillar-card-2-first {
          grid-column: span 3;
        }
        .pillar-card-2-second {
          grid-column: span 3;
        }
        .pillar-card-design {
          grid-column: span 3;
        }
        .promote-card {
          grid-column: span 2;
        }
        @media (max-width: 1100px) {
          .pillars-grid {
            gap: 16px;
          }
        }
        @media (max-width: 900px) {
          .pillars-grid {
            grid-template-columns: 1fr !important;
            gap: 16px;
          }
          .pillar-card-1, .pillar-card-2-first, .pillar-card-2-second, .pillar-card-design, .promote-card {
            grid-column: span 1 !important;
          }
        }
        .services-word-slot.exit {
          opacity: 0;
          transform: translateY(-6px);
        }
        .services-word-slot.enter {
          opacity: 1;
          transform: translateY(0);
          animation: service-word-slide 0.3s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @keyframes service-word-slide {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .service-card {
          background: rgba(255, 255, 255, 0.01);
        }
        .service-card:hover {
          transform: translateY(-4px);
          border-color: ${theme === 'light' ? '#43be52' : '#00FF00'} !important;
          box-shadow: ${theme === 'light' 
            ? '0 12px 30px rgba(67, 190, 82, 0.08)' 
            : '0 12px 30px rgba(0, 255, 0, 0.1)'} !important;
        }
        .promote-card:hover {
          border-color: ${theme === 'light' ? '#8B5CF6' : '#C084FC'} !important;
          box-shadow: ${theme === 'light' 
            ? '0 12px 30px rgba(139, 92, 246, 0.08)' 
            : '0 12px 30px rgba(168, 85, 247, 0.1)'} !important;
        }
      `}</style>
    </section>
  );
}
