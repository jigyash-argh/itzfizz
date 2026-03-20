const COL = {
  Platform: ['Fleet Management', 'Dispatch AI', 'Analytics', 'Integrations'],
  Company:  ['About', 'Careers', 'Press', 'Contact'],
  Legal:    ['Privacy', 'Terms', 'Cookies', 'Security'],
}

const linkStyle = {
  display: 'block',
  fontFamily: 'var(--font-mono)',
  fontSize: '.52rem',
  letterSpacing: '.2em',
  color: 'var(--dim)',
  textTransform: 'uppercase',
  marginBottom: '.9rem',
  cursor: 'none',
  transition: 'color .2s',
  background: 'none',
  border: 'none',
}

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--bg)',
      borderTop: '1px solid var(--muted)',
      padding: '6rem clamp(2rem, 8vw, 9rem) 3rem',
      fontFamily: 'var(--font-mono)',
    }}>

      {/* Top row */}
      <div style={{
        display:'grid',
        gridTemplateColumns:'2fr repeat(3, 1fr)',
        gap:'4rem',
        paddingBottom:'5rem',
        borderBottom:'1px solid var(--muted)',
        marginBottom:'3rem',
      }}>
        {/* Brand */}
        <div>
          <h2 style={{
            fontFamily:'var(--font-serif)',
            fontSize:'clamp(1.8rem, 3vw, 3rem)',
            fontWeight:300, marginBottom:'1.2rem',
          }}>
            ITZ<em style={{ color:'var(--gold)', fontStyle:'italic' }}>FIZZ</em>
          </h2>
          <p style={{
            fontSize:'.6rem', lineHeight:2.1, color:'var(--dim)',
            maxWidth:280, marginBottom:'2rem',
          }}>
            Premium mobility infrastructure for those who move the world forward.
          </p>
          {/* Social dots */}
          <div style={{ display:'flex', gap:'.75rem' }}>
            {['X', 'LI', 'IG', 'YT'].map(s => (
              <div key={s} style={{
                width:32, height:32, border:'1px solid var(--muted)',
                display:'flex', alignItems:'center', justifyContent:'center',
                fontSize:'.45rem', letterSpacing:'.1em', color:'var(--dim)',
                cursor:'none', transition:'border-color .2s, color .2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--gold)'
                e.currentTarget.style.color = 'var(--gold)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'var(--muted)'
                e.currentTarget.style.color = 'var(--dim)'
              }}>
                {s}
              </div>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(COL).map(([heading, links]) => (
          <div key={heading}>
            <p style={{
              fontSize:'.48rem', letterSpacing:'.4em', color:'var(--gold)',
              textTransform:'uppercase', marginBottom:'1.8rem',
            }}>
              {heading}
            </p>
            {links.map(l => (
              <button key={l} style={linkStyle}
                onMouseEnter={e => e.target.style.color = 'var(--text)'}
                onMouseLeave={e => e.target.style.color = 'var(--dim)'}>
                {l}
              </button>
            ))}
          </div>
        ))}
      </div>

      {/* Bottom row */}
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center' }}>
        <span style={{ fontSize:'.48rem', letterSpacing:'.2em', color:'var(--muted)' }}>
          © 2024 ITZFIZZ. All rights reserved.
        </span>
        <span style={{
          fontSize:'.48rem', letterSpacing:'.15em', color:'var(--muted)',
          display:'flex', alignItems:'center', gap:'.5rem',
        }}>
          <span style={{
            width:6, height:6, background:'var(--gold)', borderRadius:'50%',
            animation:'blink-dot 2s ease-in-out infinite',
          }}/>
          All systems operational
        </span>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div:first-of-type {
            grid-template-columns: 1fr 1fr !important;
          }
        }
      `}</style>
    </footer>
  )
}
