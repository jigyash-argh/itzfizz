import { useState, useEffect, useRef } from 'react'

const LINKS = ['Platform', 'Fleet', 'Insights', 'Company']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open,     setOpen]     = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const base = {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '0 2.5rem',
    height: 64,
    transition: 'background .4s, border-color .4s',
    background: scrolled ? 'rgba(7,7,7,.88)' : 'transparent',
    backdropFilter: scrolled ? 'blur(12px)' : 'none',
    borderBottom: scrolled ? '1px solid var(--muted)' : '1px solid transparent',
    fontFamily: 'var(--font-mono)',
  }

  const logoStyle = {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.35rem', fontWeight: 300,
    letterSpacing: '.18em', color: 'var(--text)',
    userSelect: 'none',
  }

  const linkStyle = {
    fontSize: '.52rem', letterSpacing: '.3em',
    textTransform: 'uppercase', color: 'var(--dim)',
    cursor: 'none', transition: 'color .2s',
    background: 'none', border: 'none',
    fontFamily: 'var(--font-mono)',
  }

  const ctaStyle = {
    fontSize: '.52rem', letterSpacing: '.3em',
    textTransform: 'uppercase',
    padding: '.55rem 1.4rem',
    border: '1px solid var(--gold)',
    color: 'var(--gold)',
    background: 'transparent',
    cursor: 'none',
    fontFamily: 'var(--font-mono)',
    transition: 'background .2s, color .2s',
  }

  return (
    <nav ref={navRef} style={base}>
      {/* Logo */}
      <span style={logoStyle}>ITZ<em style={{ color: 'var(--gold)' }}>FIZZ</em></span>

      {/* Desktop links */}
      <ul style={{ display: 'flex', gap: '2.5rem', listStyle: 'none',
                   alignItems: 'center' }}
          className="desktop-nav">
        {LINKS.map(l => (
          <li key={l}>
            <button
              style={linkStyle}
              onMouseEnter={e => e.target.style.color = 'var(--text)'}
              onMouseLeave={e => e.target.style.color = 'var(--dim)'}
            >
              {l}
            </button>
          </li>
        ))}
        <li>
          <button
            style={ctaStyle}
            onMouseEnter={e => {
              e.target.style.background = 'var(--gold)'
              e.target.style.color = '#070707'
            }}
            onMouseLeave={e => {
              e.target.style.background = 'transparent'
              e.target.style.color = 'var(--gold)'
            }}
          >
            Get Access
          </button>
        </li>
      </ul>

      {/* Hamburger (mobile) */}
      <button
        onClick={() => setOpen(o => !o)}
        style={{ display: 'none', flexDirection: 'column', gap: 5,
                 background: 'none', border: 'none', cursor: 'none',
                 padding: 4 }}
        className="hamburger"
        aria-label="Toggle menu"
      >
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block', width: 22, height: 1,
            background: 'var(--text)',
            transform: open && i === 0 ? 'rotate(45deg) translate(4px,4px)'
                      : open && i === 2 ? 'rotate(-45deg) translate(4px,-4px)'
                      : open && i === 1 ? 'scaleX(0)' : 'none',
            transition: 'transform .25s',
          }} />
        ))}
      </button>

      {/* Mobile dropdown */}
      {open && (
        <div style={{
          position: 'absolute', top: 64, left: 0, right: 0,
          background: 'rgba(7,7,7,.96)', borderBottom: '1px solid var(--muted)',
          padding: '2rem 2.5rem',
          display: 'flex', flexDirection: 'column', gap: '1.5rem',
        }}>
          {LINKS.map(l => (
            <button key={l} style={{ ...linkStyle, textAlign: 'left', fontSize: '.65rem' }}
              onClick={() => setOpen(false)}>
              {l}
            </button>
          ))}
          <button style={{ ...ctaStyle, width: 'fit-content' }}>Get Access</button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .hamburger   { display: flex !important; }
        }
      `}</style>
    </nav>
  )
}
