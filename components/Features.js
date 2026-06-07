import { useEffect, useRef } from 'react'

const features = [
  {
    icon: '⚡',
    title: 'Lightning Fast Delivery',
    desc: 'We move at startup speed without sacrificing quality. Most projects ship within 4–6 weeks from kickoff to launch.'
  },
  {
    icon: '🎯',
    title: 'Strategy-First Design',
    desc: 'Every pixel has a purpose. We align design decisions with your business goals for measurable outcomes.'
  },
  {
    icon: '🔮',
    title: 'Future-Proof Technology',
    desc: "Built on modern stacks with scalability in mind. Your product is ready for tomorrow's challenges today."
  },
  {
    icon: '🤝',
    title: 'True Partnership',
    desc: 'We embed within your team as a creative partner, not just a vendor. Your success is our success.'
  },
]

export default function Features() {
  const headerRef = useRef(null)

  useEffect(() => {
    const el = headerRef.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() }
    }, { threshold: 0.1 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section className='features-section' id='services'>
      <div className='features-header reveal' ref={headerRef}>
        <div className='section-tag'>What Makes Us Different</div>
        <h2 className='section-title'>Built For Those<br/>Who Think Big</h2>
      </div>

      <div className='features-grid'>
        {features.map((f, i) => (
          <div key={i} className='feature-card reveal'
            ref={(el) => {
              if (!el) return
              const obs = new IntersectionObserver(([e]) => {
                if (e.isIntersecting) {
                  setTimeout(() => el.classList.add('visible'), i * 80)
                  obs.disconnect()
                }
              }, { threshold: 0.1 })
              obs.observe(el)
            }}>
            <div className='feature-icon'>{f.icon}</div>
            <div className='feature-title'>{f.title}</div>
            <div className='feature-desc'>{f.desc}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
