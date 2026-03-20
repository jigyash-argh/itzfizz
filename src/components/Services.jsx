import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    num: '01',
    title: 'Executive Fleet',
    desc: 'Hand-selected vehicles. Professionally trained operators. Consistent white-glove delivery on every ride.',
    tag: 'Premium',
  },
  {
    num: '02',
    title: 'Smart Dispatch',
    desc: 'AI-powered routing that matches demand in real time. Less wait. More precision. Zero compromise.',
    tag: 'Technology',
  },
  {
    num: '03',
    title: 'Pick-Up Network',
    desc: 'Strategically placed pick-up points that reduced phone calls by 23% and improved on-time arrival by 40%.',
    tag: 'Infrastructure',
  },
  {
    num: '04',
    title: 'Analytics Suite',
    desc: 'Granular dashboards for fleet managers. Real-time KPIs, predictive maintenance alerts, and SLA tracking.',
    tag: 'Insights',
  },
]

export default function Services() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.svc-card', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 70%' },
        y: 50, opacity: 0, duration: 1,
        stagger: .15, ease: 'power2.out',
      })
      gsap.from('.svc-header', {
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%' },
        y: 30, opacity: 0, duration: .9, ease: 'power2.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} style={{
      background: 'var(--bg)',
      padding: '9rem clamp(2rem, 8vw, 9rem)',
      borderTop: '1px solid var(--muted)',
      position: 'relative',
    }}>
      <span style={{
        position:'absolute', top:'3.5rem', left:'clamp(2rem, 8vw, 9rem)',
        fontSize:'.52rem', letterSpacing:'.45em', color:'var(--muted)',
        fontFamily:'var(--font-mono)',
      }}>
        02 / Services
      </span>

      {/* Header */}
      <div className="svc-header" style={{ marginBottom:'5rem' }}>
        <p style={{
          fontFamily:'var(--font-mono)', fontSize:'.52rem',
          letterSpacing:'.4em', textTransform:'uppercase',
          color:'var(--gold)', marginBottom:'1.2rem',
        }}>
          What We Offer
        </p>
        <h2 style={{
          fontFamily:'var(--font-serif)',
          fontSize:'clamp(1.8rem, 3.5vw, 3.8rem)',
          fontWeight:300, lineHeight:1.15, maxWidth:560,
        }}>
          Built for precision,<br/>
          <em style={{ fontStyle:'italic', color:'var(--gold)' }}>delivered with elegance</em>
        </h2>
      </div>

      {/* Cards grid */}
      <div style={{
        display:'grid',
        gridTemplateColumns:'repeat(auto-fit, minmax(260px, 1fr))',
        gap:'1px',
        border:'1px solid var(--muted)',
      }}>
        {SERVICES.map((s, i) => (
          <ServiceCard key={i} {...s} />
        ))}
      </div>
    </section>
  )
}

function ServiceCard({ num, title, desc, tag }) {
  const ref = useRef(null)

  const handleEnter = () => {
    if (ref.current) ref.current.style.background = 'var(--bg2)'
  }
  const handleLeave = () => {
    if (ref.current) ref.current.style.background = 'transparent'
  }

  return (
    <div
      ref={ref}
      className="svc-card"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      style={{
        padding:'3rem 2.5rem',
        borderRight:'1px solid var(--muted)',
        transition:'background .3s',
        cursor:'none',
      }}
    >
      <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:'2rem' }}>
        <span style={{
          fontFamily:'var(--font-mono)', fontSize:'.52rem',
          letterSpacing:'.3em', color:'var(--muted)',
        }}>
          {num}
        </span>
        <span style={{
          fontFamily:'var(--font-mono)', fontSize:'.45rem',
          letterSpacing:'.25em', textTransform:'uppercase',
          color:'var(--gold)', border:'1px solid rgba(201,167,107,.3)',
          padding:'.25rem .7rem',
        }}>
          {tag}
        </span>
      </div>

      <h3 style={{
        fontFamily:'var(--font-serif)',
        fontSize:'clamp(1.4rem, 2.2vw, 1.9rem)',
        fontWeight:300, marginBottom:'1.2rem', lineHeight:1.2,
      }}>
        {title}
      </h3>

      <p style={{
        fontFamily:'var(--font-mono)',
        fontSize:'.6rem', lineHeight:2.1, color:'var(--dim)',
        letterSpacing:'.03em',
      }}>
        {desc}
      </p>

      <div style={{
        marginTop:'2.5rem', width:24, height:1, background:'var(--gold)', opacity:.5,
      }}/>
    </div>
  )
}
