import useReveal from './useReveal'

const imgPaths = [
  '/images/download-3.jpeg',
  '/images/download-4.jpeg',
  '/images/download-5.jpeg',
  '/images/download-6.jpeg',
  '/images/download-7.jpeg',
  '/images/images.jpeg'
]

const projects = [
  {
    category: 'Branding',
    title: 'NovaTech Brand Identity',
    desc: 'Complete visual identity system for a Series B startup',
    color: 'card-bg-1',
    emoji: '🔷',
    tag: 'Brand'
  },
  {
    category: 'Web Design',
    title: 'Pulse Dashboard',
    desc: 'Real-time analytics platform with live data visualization',
    color: 'card-bg-2',
    emoji: '⚡',
    tag: 'Digital'
  },
  {
    category: 'Motion',
    title: 'Aether Campaign',
    desc: '3D motion campaign reaching 12M+ impressions',
    color: 'card-bg-3',
    emoji: '🌀',
    tag: 'Motion'
  },
  {
    category: 'Product',
    title: 'Flux Mobile App',
    desc: 'Finance app with 4.9★ App Store rating',
    color: 'card-bg-4',
    emoji: '💎',
    tag: 'Product'
  },
]

export default function Projects() {
  const headerRef = useReveal()

  return (
    <section className='projects-section' id='services'>
      <div className='projects-header section reveal' ref={headerRef} style={{ maxWidth:'100%', padding:'0 48px' }}>
        <div>
          <div className='section-tag'>Selected Work</div>
          <h2 className='section-title'>Projects That<br/>Made History</h2>
        </div>
        <div style={{ textAlign:'right' }}>
          <p className='section-subtitle' style={{ textAlign:'right', maxWidth:320 }}>
            A curated selection of campaigns, products and brands we've built from the ground up.
          </p>
          <a href='#' style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, color:'var(--blue2)', fontFamily:'var(--font-ui)', fontWeight:600, textDecoration:'none', marginTop:16, borderBottom:'1px solid rgba(96,165,250,0.3)', paddingBottom:2 }}>
            View All Projects
            <svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5'>
              <path d='M5 12h14M12 5l7 7-7 7'/>
            </svg>
          </a>
        </div>
      </div>

      <div className='cards-grid'>
        {projects.map((p, i) => (
          <div key={i} className={`project-card reveal reveal-delay-${i+1}`} style={{ opacity:0, transform:'translateY(32px)', transition:`opacity 0.7s ease ${i*0.1}s, transform 0.7s ease ${i*0.1}s` }}
            ref={(el) => {
              if (!el) return
              const obs = new IntersectionObserver(([e]) => {
                if (e.isIntersecting) { el.style.opacity=1; el.style.transform='none'; obs.disconnect() }
              }, { threshold:0.1 })
              obs.observe(el)
            }}>
            <div className='project-card-inner'>
              <div className={`card-bg ${p.color}`} />
              <div className='card-visual'>
                <img src={imgPaths[i % imgPaths.length]} alt={p.title} className='card-visual-img' />
              </div>
              <div className='card-overlay' />
              <div className='card-arrow'>↗</div>
              <div className='card-content'>
                <div className='card-category'>{p.category}</div>
                <div className='card-title'>{p.title}</div>
                <div className='card-desc'>{p.desc}</div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
