export default function Footer() {
  const cols = [
    {
      heading: 'Services',
      links: ['Brand Identity', 'Web Design', 'Product Design', 'Motion Design', 'Development']
    },
    {
      heading: 'Company',
      links: ['About Us', 'Our Work', 'Careers', 'Press', 'Contact']
    },
    {
      heading: 'Resources',
      links: ['Blog', 'Case Studies', 'Design System', 'Open Source', 'Newsletter']
    }
  ]

  return (
    <footer>
      <div className='footer'>
        <div className='footer-grid'>
          <div className='footer-brand'>
            <div style={{ display:'flex', alignItems:'center', gap:8 }}>
              <div className='nav-logo-mark' style={{ width:28, height:28, background:'linear-gradient(135deg, #3b82f6, #22d3ee)', borderRadius:6, display:'flex', alignItems:'center', justifyContent:'center', fontSize:13, fontWeight:900, color:'#fff', fontFamily:'var(--font-ui)' }}>R</div>
              <span style={{ fontFamily:'var(--font-ui)', fontWeight:700, fontSize:16 }}>Reinvented</span>
            </div>
            <p>A creative studio for brands that want to lead, not follow. We build digital experiences that matter.</p>
            <div className='footer-socials' style={{ marginTop:16 }}>
              {['𝕏', 'in', 'be', '▶', 'ig'].map((s, i) => (
                <a key={i} href='#' className='social-btn'>{s}</a>
              ))}
            </div>
          </div>

          {cols.map((col, i) => (
            <div key={i}>
              <div className='footer-heading'>{col.heading}</div>
              <ul className='footer-links'>
                {col.links.map(l => <li key={l}><a href='#'>{l}</a></li>)}
              </ul>
            </div>
          ))}
        </div>

        <div className='footer-bottom'>
          <span>© 2025 Reinvented Studio. All rights reserved.</span>
          <div style={{ display:'flex', gap:20 }}>
            <a href='#' style={{ color:'var(--text3)', textDecoration:'none', fontSize:12, fontFamily:'var(--font-ui)' }}>Privacy</a>
            <a href='#' style={{ color:'var(--text3)', textDecoration:'none', fontSize:12, fontFamily:'var(--font-ui)' }}>Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
