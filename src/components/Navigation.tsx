import { useState, useRef, useEffect } from 'react';

interface NavigationProps {
  title?: string;
  accent?: string;
  accentDark?: string;
  accentText?: string;
}

export default function Navigation({
  title = 'Age Check',
  accent = '#efcfe3',
  accentDark = '#df7396',
  accentText = '#6b2d4a',
}: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [dateStr, setDateStr] = useState('');
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setDateStr(new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' }));
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/alcohol', label: 'Alcohol' },
    { href: '/tobacco', label: 'Tobacco' },
    { href: '/vaping', label: 'Vaping' },
    { href: '/gambling', label: 'Gambling' },
    { href: '/fireworks', label: 'Fireworks' },
    { href: '/petrol', label: 'Petrol' },
  ];

  return (
    <>
      {/* Top bar */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        padding: '1.2rem 1.8rem',
        zIndex: 50,
        pointerEvents: 'none',
      }}>
        <a href="/" style={{
          color: accentDark,
          textDecoration: 'none',
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 500,
          fontSize: '1rem',
          pointerEvents: 'auto',
          opacity: 0.7,
        }}>
          {dateStr}
        </a>
        <button
          onClick={() => setIsOpen(true)}
          style={{
            background: 'none', border: 'none',
            cursor: 'pointer', padding: '0.4rem',
            pointerEvents: 'auto',
            display: 'flex', flexDirection: 'column', gap: '5px',
          }}
          aria-expanded={isOpen}
          aria-label="Open menu"
        >
          {[0,1,2].map(i => (
            <span key={i} style={{
              display: 'block', width: '26px', height: '2.5px',
              backgroundColor: accentDark, borderRadius: '2px', opacity: 0.7,
            }} />
          ))}
        </button>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          style={{
            position: 'fixed', inset: 0,
            backgroundColor: 'rgba(0,0,0,0.3)',
            zIndex: 99, backdropFilter: 'blur(4px)',
          }}
        />
      )}

      {/* Drawer */}
      <div
        ref={menuRef}
        style={{
          position: 'fixed', top: 0, right: 0, bottom: 0,
          width: '280px',
          backgroundColor: accent,
          zIndex: 100,
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
          boxShadow: '-12px 0 40px rgba(0,0,0,0.12)',
          display: 'flex', flexDirection: 'column',
          padding: '2rem 0',
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        <button
          onClick={() => setIsOpen(false)}
          style={{
            alignSelf: 'flex-end', background: 'none', border: 'none',
            cursor: 'pointer', color: accentDark,
            marginRight: '1.8rem', marginBottom: '2rem',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '1rem', fontWeight: 700,
            letterSpacing: '0.05em', textTransform: 'uppercase',
            opacity: 0.8,
          }}
          aria-label="Close menu"
        >
          Close
        </button>

        {navLinks.map((link) => (
          <a
            key={link.href}
            href={link.href}
            style={{
              color: accentDark,
              textDecoration: 'none',
              padding: '1rem 2rem',
              fontSize: '1.6rem',
              fontWeight: 900,
              fontFamily: "'Fraunces', serif",
              borderBottom: `1px solid ${accentDark}30`,
              transition: 'padding-left 0.15s',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.paddingLeft = '2.6rem'; }}
            onMouseLeave={(e) => { e.currentTarget.style.paddingLeft = '2rem'; }}
            onClick={() => setIsOpen(false)}
          >
            {link.label}
          </a>
        ))}
      </div>
    </>
  );
}
