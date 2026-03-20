import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.about-child', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 72%' },
        y: 40, opacity: 0, duration: 1.1, stagger: .16, ease: 'power2.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const lineStyle = {
    height: 1, background: 'var(--muted)', margin: '3rem 0',
  }

  return (
    <section ref={sectionRef} style={{
      background: 'var(--bg2)',
      padding: '9rem clamp(2rem, 8vw, 9rem)',
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '6rem',
      position: 'relative',
    }}>
      {/* Section number */}
      <span style={{
        position: 'absolute', top: '3.5rem', left: 'clamp(2rem, 8vw, 9rem)',
        fontSize: '.52rem', letterSpacing: '.45em', color: 'var(--muted)',
        fontFamily: 'var(--font-mono)',
      }}>
        01 / About
      </span>

      {/* Left col */}
      <div>
        <p className="about-child" style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '.52rem', letterSpacing: '.4em',
          textTransform: 'uppercase', color: 'var(--gold)',
          marginBottom: '1.8rem',
        }}>
          Who We Are
        </p>
        <h2 className="about-child" style={{
          fontFamily: 'var(--font-serif)',
          fontSize: 'clamp(2rem, 4vw, 4.2rem)',
          fontWeight: 300, lineHeight: 1.15,
        }}>
          Redefining how the world experiences{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>
            premium mobility
          </em>
        </h2>

        <div className="about-child" style={lineStyle}/>

        <p className="about-child" style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '.65rem', lineHeight: 2.3, color: 'var(--dim)',
          letterSpacing: '.03em',
        }}>
          We stand at the intersection of luxury and innovation — delivering
          seamless experiences that transform the way people connect with
          premium transportation. Every detail, engineered for those who
          demand more.
        </p>

        <button
          className="about-child"
          style={{
            marginTop: '2.5rem',
            padding: '.8rem 2rem',
            border: '1px solid var(--gold)',
            background: 'transparent',
            color: 'var(--gold)',
            fontFamily: 'var(--font-mono)',
            fontSize: '.52rem', letterSpacing: '.3em',
            textTransform: 'uppercase',
            cursor: 'none',
            transition: 'background .25s, color .25s',
          }}
          onMouseEnter={e => {
            e.target.style.background = 'var(--gold)'
            e.target.style.color = '#070707'
          }}
          onMouseLeave={e => {
            e.target.style.background = 'transparent'
            e.target.style.color = 'var(--gold)'
          }}
        >
          Our Story
        </button>
      </div>

      {/* Right col — grid of mini facts */}
      <div className="about-child" style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '1px', alignContent: 'start',
        border: '1px solid var(--muted)',
      }}>
        {[
          { label: 'Founded',     value: '2024'       },
          { label: 'Cities',      value: '14+'        },
          { label: 'Fleet Size',  value: '2,400+'     },
          { label: 'Daily Rides', value: '18,000+'    },
          { label: 'NPS Score',   value: '92'         },
          { label: 'Uptime SLA',  value: '99.98%'     },
        ].map(({ label, value }) => (
          <div key={label} style={{
            padding: '2rem 1.6rem',
            borderRight: '1px solid var(--muted)',
            borderBottom: '1px solid var(--muted)',
          }}>
            <div style={{
              fontFamily: 'var(--font-serif)',
              fontSize: 'clamp(1.5rem, 2.5vw, 2.5rem)',
              fontWeight: 300, color: 'var(--gold)', lineHeight: 1,
            }}>
              {value}
            </div>
            <div style={{
              marginTop: '.5rem', fontSize: '.5rem',
              letterSpacing: '.2em', color: 'var(--dim)',
              textTransform: 'uppercase',
            }}>
              {label}
            </div>
          </div>
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          section { grid-template-columns: 1fr !important; gap: 3rem !important; }
        }
      `}</style>
    </section>
  )
}
