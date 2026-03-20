const ITEMS = [
  'Premium Mobility', '✦', 'Scroll-Driven UX', '✦',
  'Zero Downtime', '✦', 'Real-Time Dispatch', '✦',
  'White-Glove Service', '✦', 'Precision Engineering', '✦',
]

const doubled = [...ITEMS, ...ITEMS]

export default function Ticker() {
  return (
    <div style={{
      overflow: 'hidden',
      borderTop:    '1px solid var(--muted)',
      borderBottom: '1px solid var(--muted)',
      background: 'var(--bg2)',
      padding: '.85rem 0',
    }}>
      <div style={{
        display: 'flex', gap: '3rem',
        animation: 'ticker 22s linear infinite',
        whiteSpace: 'nowrap',
        width: 'max-content',
      }}>
        {doubled.map((item, i) => (
          <span key={i} style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '.52rem',
            letterSpacing: '.32em',
            textTransform: 'uppercase',
            color: item === '✦' ? 'var(--gold)' : 'var(--dim)',
          }}>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
