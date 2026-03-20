import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const METRICS = [
  { num: 58,   suffix: '%', label: 'Increase in pick-up point use'      },
  { num: 23,   suffix: '%', label: 'Decreased customer phone calls'      },
  { num: 27,   suffix: '%', label: 'Growth in repeat riders'             },
  { num: 40,   suffix: '%', label: 'Reduction in dispatch time'          },
  { num: 99.9, suffix: '%', label: 'Fleet uptime SLA achieved'           },
  { num: 18,   suffix: 'K+', label: 'Daily rides completed'              },
]

export default function Stats() {
  const sectionRef = useRef(null)
  const numRefs    = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Reveal section
      gsap.from('.metric-card', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 68%' },
        y: 40, opacity: 0, duration: .9, stagger: .1, ease: 'power2.out',
      })

      // Count-up each number
      METRICS.forEach((m, i) => {
        const el = numRefs.current[i]
        if (!el) return
        gsap.fromTo({ val: 0 }, { val: m.num }, {
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%' },
          duration: 2, ease: 'power2.out',
          onUpdate() {
            el.textContent = this.targets()[0].val.toFixed(m.num % 1 ? 1 : 0) + m.suffix
          },
        })
      })

      gsap.from('.stats-header-child', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
        y: 30, opacity: 0, duration: .9, stagger: .14, ease: 'power2.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} style={{
      background: 'var(--bg2)',
      padding: '9rem clamp(2rem, 8vw, 9rem)',
      borderTop: '1px solid var(--muted)',
      position: 'relative',
    }}>
      <span style={{
        position:'absolute', top:'3.5rem', left:'clamp(2rem, 8vw, 9rem)',
        fontSize:'.52rem', letterSpacing:'.45em', color:'var(--muted)',
        fontFamily:'var(--font-mono)',
      }}>
        03 / Impact
      </span>

      <div style={{ marginBottom:'5rem' }}>
        <p className="stats-header-child" style={{
          fontFamily:'var(--font-mono)', fontSize:'.52rem',
          letterSpacing:'.4em', textTransform:'uppercase',
          color:'var(--gold)', marginBottom:'1.2rem',
        }}>
          By The Numbers
        </p>
        <h2 className="stats-header-child" style={{
          fontFamily:'var(--font-serif)',
          fontSize:'clamp(1.8rem, 3.5vw, 3.8rem)',
          fontWeight:300, lineHeight:1.15,
        }}>
          Results that speak<br/>
          <em style={{ fontStyle:'italic', color:'var(--gold)' }}>for themselves</em>
        </h2>
      </div>

      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))',
        gap:'1px',
        border:'1px solid var(--muted)',
      }}>
        {METRICS.map((m, i) => (
          <div key={i} className="metric-card" style={{
            padding:'2.5rem 2rem',
            borderRight:'1px solid var(--muted)',
            borderBottom:'1px solid var(--muted)',
          }}>
            <div
              ref={el => numRefs.current[i] = el}
              style={{
                fontFamily:'var(--font-serif)',
                fontSize:'clamp(2.2rem, 4vw, 3.8rem)',
                fontWeight:300, color:'var(--gold)', lineHeight:1,
              }}
            >
              0{m.suffix}
            </div>
            <div style={{
              marginTop:'.6rem', fontSize:'.52rem',
              letterSpacing:'.18em', color:'var(--dim)',
              textTransform:'uppercase', lineHeight:1.7,
            }}>
              {m.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
