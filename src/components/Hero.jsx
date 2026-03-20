import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CarSVG     from './CarSVG'
import SpeedLines from './SpeedLines'

gsap.registerPlugin(ScrollTrigger)

const HEADLINE = 'WELCOME ITZFIZZ'

const STATS = [
  { num: '58%', label: 'Increase in pick-up point usage'    },
  { num: '23%', label: 'Decrease in customer phone calls'   },
  { num: '27%', label: 'Increase in pick-up point usage'    },
  { num: '40%', label: 'Decrease in customer phone calls'   },
]

export default function Hero() {
  const wrapRef    = useRef(null)
  const heroRef    = useRef(null)
  const carRef     = useRef(null)
  const taglineRef = useRef(null)
  const scrollProg = useRef(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // ── Intro animation ────────────────────────────────────────────────
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, delay: .3 })

      tl.to('.hero-letter',   { opacity: 1, y: 0, duration: .85, stagger: .05 })
        .to('#hero-brand',    { opacity: 1, duration: .9 }, '-=.5')
        .to('#hero-tagline',  { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, '-=.5')
        .to('.stat-cell',     { opacity: 1, y: 0, duration: .75, stagger: .12  }, '-=.4')
        .to('#scroll-hint',   { opacity: 1, duration: .8 }, '-=.2')

      // ── Idle float ─────────────────────────────────────────────────────
      gsap.to('#car-float', {
        y: -12, duration: 2.8, ease: 'sine.inOut', yoyo: true, repeat: -1, delay: 1.5,
      })

      // ── Pin hero ────────────────────────────────────────────────────────
      ScrollTrigger.create({
        trigger:    wrapRef.current,
        start:      'top top',
        end:        '+=180%',
        pin:        heroRef.current,
        pinSpacing: true,
      })

      // ── Scroll-driven timeline ──────────────────────────────────────────
      gsap.timeline({
        scrollTrigger: {
          trigger:  wrapRef.current,
          start:    'top top',
          end:      '+=180%',
          scrub:    1.6,
          onUpdate: self => { scrollProg.current = self.progress },
        },
      })
      .fromTo('#car-wrap',
        { x: '130vw', rotate: -5, scale: .86 },
        { x: '0vw',   rotate:  0, scale: 1, ease: 'power2.out', duration: .55 }, 0)
      .to('#hero-tagline',
        { x: -50, opacity: 0, duration: .28, ease: 'power1.in' }, .3)
      .to('#car-wrap',
        { x: '-10vw', scale: 1.06, ease: 'power1.inOut', duration: .3 }, .55)
      .to('.hero-letter',
        { x: -30, opacity: 0, stagger: { each: .022, from: 'end' }, duration: .3 }, .65)
      .to('#car-wrap',
        { x: '-26vw', opacity: .65, duration: .25, ease: 'power2.in' }, .77)
    }, wrapRef)

    return () => ctx.revert()
  }, [])

  /* ── Letter styles ─────────────────────────────────────────────────────── */
  const letterStyle = {
    fontFamily: 'var(--font-serif)',
    fontSize:   'clamp(.8rem, 1.5vw, 1.15rem)',
    fontWeight: 300,
    color:      'var(--text)',
    lineHeight: 2,
    letterSpacing: '.08em',
    opacity: 0,
    transform:  'translateY(10px)',
    willChange: 'transform, opacity',
  }

  return (
    <div ref={wrapRef} style={{ position: 'relative' }}>

      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        style={{
          position: 'relative',
          width: '100vw', height: '100vh',
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: '72px 1fr',
          gridTemplateRows: '1fr 120px',
          background: 'var(--bg)',
        }}
      >
        {/* Grid lines */}
        <div style={{ position:'absolute', top:0, bottom:0, left:72, width:1, background:'var(--muted)' }}/>
        <div style={{ position:'absolute', left:0, right:0, bottom:120, height:1, background:'var(--muted)' }}/>

        {/* Corner ornament */}
        <div style={{
          position:'absolute', top:0, left:72, width:48, height:48, opacity:.5,
          borderTop:'1px solid var(--gold)', borderRight:'1px solid var(--gold)',
        }}/>

        {/* ── Vertical letters ──────────────────────────────────────────── */}
        <div style={{
          gridColumn:1, gridRow:1,
          display:'flex', flexDirection:'column', alignItems:'center',
          justifyContent:'center', padding:'2rem 0', gap:1, zIndex:10,
        }}>
          {HEADLINE.split('').map((ch, i) =>
            ch === ' '
              ? <div key={i} style={{ height:'1.2rem' }} className="hero-letter"/>
              : <div key={i} className="hero-letter" style={letterStyle}>{ch}</div>
          )}
        </div>

        {/* ── Main canvas ───────────────────────────────────────────────── */}
        <div style={{
          gridColumn:2, gridRow:1,
          position:'relative', overflow:'hidden',
          display:'flex', alignItems:'center', justifyContent:'center',
        }}>
          {/* Brand tag */}
          <div id="hero-brand" style={{
            position:'absolute', top:'2.5rem', right:'3.5rem',
            fontSize:'.55rem', letterSpacing:'.45em',
            textTransform:'uppercase', color:'var(--gold)', opacity:0,
          }}>
            ITZFIZZ — Est. 2024
          </div>

          {/* Tagline */}
          <div id="hero-tagline" ref={taglineRef} style={{
            position:'absolute', left:'3rem', top:'50%',
            transform:'translateY(-50%)',
            zIndex:5, opacity:0, pointerEvents:'none',
          }}>
            <h1 style={{
              fontFamily:'var(--font-serif)',
              fontSize:'clamp(2.2rem, 5vw, 5.8rem)',
              fontWeight:300, lineHeight:1.05,
            }}>
              Future<br/>of{' '}
              <em style={{ fontStyle:'italic', color:'var(--gold)' }}>Motion</em>
            </h1>
            <p style={{
              marginTop:'.9rem', fontSize:'.55rem',
              letterSpacing:'.35em', color:'var(--dim)', textTransform:'uppercase',
            }}>
              Premium Mobility Redefined
            </p>
          </div>

          {/* Car stage */}
          <div style={{ position:'absolute', inset:0, display:'flex',
                        alignItems:'center', justifyContent:'center' }}>
            <SpeedLines progressRef={scrollProg} />

            <div id="car-wrap" style={{
              position:'relative',
              width:'clamp(240px, 36vw, 500px)',
              filter:'drop-shadow(0 40px 80px rgba(0,0,0,.9))',
              transform:'translateX(130vw) rotate(-4deg)',
              willChange:'transform',
            }}>
              <div id="car-float">
                <CarSVG />
              </div>
            </div>
          </div>

          {/* Scroll hint */}
          <div id="scroll-hint" style={{
            position:'absolute', bottom:'7rem', right:'3.5rem',
            display:'flex', flexDirection:'column', alignItems:'center',
            gap:'.6rem', opacity:0, zIndex:10,
          }}>
            <span style={{
              fontSize:'.5rem', letterSpacing:'.35em',
              color:'var(--dim)', textTransform:'uppercase',
              writingMode:'vertical-rl',
            }}>
              Scroll
            </span>
            <div style={{
              width:1, height:50,
              background:'linear-gradient(to bottom, var(--gold), transparent)',
              animation:'pulse-line 2.4s ease-in-out infinite',
            }}/>
          </div>
        </div>

        {/* ── Stats row ─────────────────────────────────────────────────── */}
        <div style={{
          gridColumn:'1 / -1', gridRow:2,
          display:'grid',
          gridTemplateColumns:'72px repeat(4, 1fr)',
          height:120,
        }}>
          <div style={{ borderRight:'1px solid var(--muted)' }}/>
          {STATS.map((s, i) => (
            <div key={i} className="stat-cell" style={{
              padding:'1.4rem 2rem',
              borderRight: i < 3 ? '1px solid var(--muted)' : 'none',
              display:'flex', flexDirection:'column', justifyContent:'center',
              opacity:0, transform:'translateY(16px)', willChange:'transform,opacity',
            }}>
              <div style={{
                fontFamily:'var(--font-serif)',
                fontSize:'clamp(1.8rem, 3.2vw, 3rem)',
                fontWeight:300, color:'var(--gold)', lineHeight:1,
              }}>
                {s.num}
              </div>
              <div style={{
                marginTop:'.45rem', fontSize:'.52rem',
                letterSpacing:'.18em', color:'var(--dim)',
                textTransform:'uppercase', maxWidth:180, lineHeight:1.7,
              }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Scroll space */}
      <div style={{ height:'180vh', background:'var(--bg)' }}/>

      <style>{`
        @media (max-width: 768px) {
          section { grid-template-columns: 48px 1fr !important; }
          .stat-cell:nth-child(n+4) { display: none; }
        }
      `}</style>
    </div>
  )
}
