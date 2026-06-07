import { useEffect, useRef, useState } from 'react'

export default function CTA() {
  const ref = useRef(null)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('visible'); obs.disconnect() }
    }, { threshold: 0.2 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email) { setSubmitted(true); setEmail('') }
  }

  return (
    <section className='cta-section' id='contact'>
      <div className='cta-glow' />
      <div className='cta-inner reveal' ref={ref}>
        <div className='cta-badge'>Ready to Start?</div>
        <h2 className='cta-title'>
          LET'S BUILD<br/>
          <span>SOMETHING</span><br/>
          LEGENDARY
        </h2>
        <p className='cta-desc'>
          Drop your email and we'll set up a free 30-minute strategy call. 
          No fluff — just a real conversation about your vision.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className='cta-email-form'>
            <input
              type='email'
              className='cta-email-input'
              placeholder='your@email.com'
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <button type='submit' className='btn-primary' style={{ borderRadius:6, padding:'9px 20px', fontSize:13, whiteSpace:'nowrap' }}>
              Let's Talk →
            </button>
          </form>
        ) : (
          <div style={{ display:'inline-flex', alignItems:'center', gap:10, background:'rgba(74,222,128,0.1)', border:'1px solid rgba(74,222,128,0.25)', borderRadius:10, padding:'12px 24px', color:'#4ade80', fontFamily:'var(--font-ui)', fontSize:14, fontWeight:500 }}>
            ✓ &nbsp;We'll be in touch within 24 hours!
          </div>
        )}

        <p style={{ fontSize:11, color:'var(--text3)', marginTop:16, fontFamily:'var(--font-ui)' }}>
          No spam. No commitment. Just good conversation.
        </p>
      </div>
    </section>
  )
}
