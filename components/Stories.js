import { useEffect, useRef } from 'react'

const imgPaths = [
  '/images/download-3.jpeg',
  '/images/download-4.jpeg',
  '/images/download-5.jpeg',
  '/images/download-6.jpeg',
  '/images/download-7.jpeg',
  '/images/images.jpeg'
]

const stories = [
  {
    category: 'Case Study',
    title: 'How We Helped a Fintech Startup Raise $40M Through Brand Storytelling',
    excerpt: 'NovaTech came to us with a brilliant product but a forgettable brand. In 6 weeks, we transformed their identity into something investors couldn\'t ignore — leading to their biggest funding round yet.',
    emoji: '💰',
    bg: 'linear-gradient(135deg, #0a1628, #1a3a5e)',
    date: 'Jun 12, 2025',
    read: '8 min read',
    featured: true
  },
  {
    category: 'Insights',
    title: 'The Design Principles We Use on Every Single Project',
    excerpt: 'After 320+ projects, we\'ve distilled our creative process into 7 non-negotiable principles.',
    emoji: '✏️',
    bg: 'linear-gradient(135deg, #0f0a28, #2a1a4a)',
    date: 'May 28, 2025',
    read: '5 min read',
    featured: false
  },
  {
    category: 'Behind the Work',
    title: 'Designing Pulse: Real-Time Data That Actually Makes Sense',
    excerpt: 'A deep dive into how we approached complex data visualization for Pulse Dashboard.',
    emoji: '📊',
    bg: 'linear-gradient(135deg, #081020, #0a2040)',
    date: 'May 14, 2025',
    read: '6 min read',
    featured: false
  },
]

export default function Stories() {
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
    <section className='stories-section' id='stories'>
      <div className='stories-header reveal' ref={headerRef}>
        <div>
          <div className='section-tag'>Business Stories</div>
          <h2 className='section-title'>Insights From<br/>The Frontlines</h2>
        </div>
        <a href='#' style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:'var(--blue2)', fontFamily:'var(--font-ui)', fontWeight:600, textDecoration:'none', borderBottom:'1px solid rgba(96,165,250,0.3)', paddingBottom:2 }}>
          All Stories →
        </a>
      </div>

      <div className='stories-grid'>
        {stories.map((s, i) => (
          <div key={i} className={`story-card${s.featured ? ' featured' : ''} reveal`}
            ref={(el) => {
              if (!el) return
              const obs = new IntersectionObserver(([e]) => {
                if (e.isIntersecting) {
                  setTimeout(() => el.classList.add('visible'), i * 100)
                  obs.disconnect()
                }
              }, { threshold: 0.1 })
              obs.observe(el)
            }}>
            <div className='story-card-img' style={{ aspectRatio: s.featured ? '16/10' : '16/9' }}>
              <div className='story-img-bg' style={{ backgroundImage: `url(${imgPaths[i % imgPaths.length]})` }} />
              <span style={{ position:'relative', zIndex:2, fontSize: s.featured ? 64 : 40 }}>{s.emoji}</span>
            </div>
            <div className='story-body'>
              <div className='story-category'>{s.category}</div>
              <div className='story-title'>{s.title}</div>
              {s.featured && <div className='story-excerpt'>{s.excerpt}</div>}
              <div className='story-meta'>
                <span>📅 {s.date}</span>
                <span>·</span>
                <span>⏱ {s.read}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
