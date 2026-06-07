import { useEffect, useRef } from 'react'

export default function Quote() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() }
    }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  return (
    <section className='quote-section'>
      <div className='quote-bg' />
      <div className='quote-inner reveal' ref={ref}>
        <span className='quote-mark'>❝</span>
        <p className='quote-text'>
          Working with Reinvented wasn't just a project — it was a{' '}
          <em>transformation</em>. They didn't just build our product,{' '}
          they redefined how we think about our entire brand.
        </p>
        <div className='quote-author'>
          <div className='author-avatar'>SL</div>
          <div className='author-info'>
            <div className='author-name'>Sarah Liu</div>
            <div className='author-role'>CEO, NovaTech · Series B</div>
          </div>
        </div>
      </div>
    </section>
  )
}
