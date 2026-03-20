import { useEffect, useRef } from 'react'

export default function SpeedLines({ progressRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    const resize = () => {
      canvas.width  = canvas.offsetWidth  || window.innerWidth
      canvas.height = canvas.offsetHeight || window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const lines = Array.from({ length: 65 }, () => ({
      y:       Math.random() * canvas.height,
      x:       canvas.width * (.45 + Math.random() * .55),
      len:     40  + Math.random() * 130,
      speed:   1.5 + Math.random() * 4,
      opacity: .04 + Math.random() * .14,
      width:   .3  + Math.random() * .8,
    }))

    let raf
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const p     = progressRef?.current ?? 0
      const alpha = Math.min(p * 2.8, 1)

      if (p > .01) {
        lines.forEach(l => {
          const g = ctx.createLinearGradient(l.x, l.y, l.x - l.len, l.y)
          g.addColorStop(0, `rgba(201,167,107,${l.opacity * alpha})`)
          g.addColorStop(1, 'rgba(201,167,107,0)')
          ctx.strokeStyle = g
          ctx.lineWidth   = l.width
          ctx.beginPath()
          ctx.moveTo(l.x, l.y)
          ctx.lineTo(l.x - l.len, l.y)
          ctx.stroke()

          l.x -= l.speed * Math.max(alpha, .3)
          if (l.x < -l.len) {
            l.x = canvas.width + Math.random() * 80
            l.y = Math.random() * canvas.height
          }
        })
      }
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      cancelAnimationFrame(raf)
    }
  }, [progressRef])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
      }}
    />
  )
}
