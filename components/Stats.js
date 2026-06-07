import { useEffect, useRef, useState } from 'react'

function CountUp({ target, suffix = '', duration = 2000 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const startTime = performance.now()
        const animate = (currentTime) => {
          const elapsed = currentTime - startTime
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          setCount(Math.floor(eased * target))
          if (progress < 1) requestAnimationFrame(animate)
          else setCount(target)
        }
        requestAnimationFrame(animate)
        observer.disconnect()
      }
    }, { threshold: 0.5 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [target, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

const stats = [
  { number: 320, suffix: '+', label: 'Projects Delivered', sub: 'Across 28 countries' },
  { number: 98,  suffix: '%', label: 'Client Satisfaction', sub: 'Based on post-project surveys' },
  { number: 12,  suffix: 'M+', label: 'Users Reached', sub: 'Through our digital products' },
  { number: 7,   suffix: '+', label: 'Years of Excellence', sub: 'In design & development' },
]

export default function Stats() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <div className='stats-section' id='about'>
      <div className='stats-inner reveal' ref={ref}>
        <div>
          <div className='section-tag'>By The Numbers</div>
          <h2 className='section-title' style={{ marginBottom:16 }}>
            Meaningful<br />Results<br />Always
          </h2>
          <p style={{ fontSize:14, color:'var(--text2)', lineHeight:1.7, fontWeight:300, maxWidth:320 }}>
            We measure our success by the impact we create for the businesses and people we serve.
          </p>
          <a href='#contact' className='btn-primary' style={{ marginTop:28, display:'inline-flex' }}>
            Start a Project →
          </a>
        </div>

        <div className='stats-grid'>
          {stats.map((s, i) => (
            <div key={i} className='stat-item'>
              <span className='stat-number'>
                <CountUp target={s.number} suffix={s.suffix} />
              </span>
              <div className='stat-label'>{s.label}</div>
              <div className='stat-sub'>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
