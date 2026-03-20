import { useEffect, useRef } from 'react'

const s = {
  dot: {
    position: 'fixed', width: 8, height: 8,
    background: 'var(--gold)', borderRadius: '50%',
    pointerEvents: 'none', zIndex: 9999,
    transform: 'translate(-50%,-50%)',
    mixBlendMode: 'difference',
    transition: 'transform .1s',
  },
  ring: {
    position: 'fixed', width: 36, height: 36,
    border: '1px solid rgba(201,167,107,.4)', borderRadius: '50%',
    pointerEvents: 'none', zIndex: 9998,
    transform: 'translate(-50%,-50%)',
    transition: 'width .2s, height .2s, border-color .2s',
  },
}

export default function Cursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)
  const pos     = useRef({ mx: 0, my: 0, rx: 0, ry: 0 })

  useEffect(() => {
    const onMove = e => {
      pos.current.mx = e.clientX
      pos.current.my = e.clientY
    }
    document.addEventListener('mousemove', onMove)

    // Expand ring on links/buttons
    const onEnter = () => {
      if (ringRef.current) {
        ringRef.current.style.width  = '56px'
        ringRef.current.style.height = '56px'
        ringRef.current.style.borderColor = 'rgba(201,167,107,.8)'
      }
    }
    const onLeave = () => {
      if (ringRef.current) {
        ringRef.current.style.width  = '36px'
        ringRef.current.style.height = '36px'
        ringRef.current.style.borderColor = 'rgba(201,167,107,.4)'
      }
    }
    document.querySelectorAll('a, button').forEach(el => {
      el.addEventListener('mouseenter', onEnter)
      el.addEventListener('mouseleave', onLeave)
    })

    let raf
    const animate = () => {
      const p = pos.current
      p.rx += (p.mx - p.rx) * .16
      p.ry += (p.my - p.ry) * .16
      if (dotRef.current) {
        dotRef.current.style.left = p.mx + 'px'
        dotRef.current.style.top  = p.my + 'px'
      }
      if (ringRef.current) {
        ringRef.current.style.left = p.rx + 'px'
        ringRef.current.style.top  = p.ry + 'px'
      }
      raf = requestAnimationFrame(animate)
    }
    animate()

    return () => {
      document.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div ref={dotRef}  style={s.dot}  />
      <div ref={ringRef} style={s.ring} />
    </>
  )
}
