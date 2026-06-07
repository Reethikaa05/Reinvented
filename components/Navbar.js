import { useEffect, useState } from 'react'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = ['Work', 'Services', 'About', 'Stories', 'Contact']

  return (
    <>
      <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
        <a href='#' className='nav-logo'>
          <div className='nav-logo-mark'>R</div>
          Reinvented
        </a>

        <ul className='nav-links'>
          {links.map(l => (
            <li key={l}><a href={`#${l.toLowerCase()}`}>{l}</a></li>
          ))}
          <li><a href='#contact' className='nav-cta'>Get Started</a></li>
        </ul>

        <div className='nav-hamburger' onClick={() => setMenuOpen(true)}>
          <span /><span /><span />
        </div>
      </nav>

      {/* Mobile Menu */}
      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        <button onClick={() => setMenuOpen(false)} style={{ position:'absolute', top:20, right:24, background:'none', border:'none', color:'var(--text)', fontSize:28, cursor:'pointer' }}>✕</button>
        {links.map((l, i) => (
          <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setMenuOpen(false)}
            style={{ animationDelay: `${i * 0.06}s` }}>
            {l}
          </a>
        ))}
        <a href='#contact' className='btn-primary' onClick={() => setMenuOpen(false)} style={{ fontSize:16 }}>
          Get Started →
        </a>
      </div>
    </>
  )
}
