import { useEffect, useRef } from 'react'

export default function ScrollProgress() {
  const barRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      const s   = document.documentElement
      const pct = (s.scrollTop / (s.scrollHeight - s.clientHeight)) * 100
      if (barRef.current) barRef.current.style.width = pct + '%'
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div
      ref={barRef}
      style={{
        position: 'fixed', top: 0, left: 0, height: 2, width: '0%',
        background: 'linear-gradient(to right, transparent, var(--gold))',
        zIndex: 300, transition: 'width .05s linear',
        pointerEvents: 'none',
      }}
    />
  )
}
