export default function Hero() {
  return (
    <section className='hero' id='work'>
      {/* Background Elements */}
      <div className='hero-bg'>
        <div className='hero-gradient' />
        <div className='hero-grid' />
        <div className='hero-orbs'>
          <div className='orb orb-1' />
          <div className='orb orb-2' />
          <div className='orb orb-3' />
        </div>
      </div>

      <div className='hero-content'>
        <div className='hero-eyebrow'>
          <div className='eyebrow-dot' />
          Next Generation Creative Studio
        </div>

        <h1 className='hero-title'>
          TOGETHER WE
          <span>REINVENTED</span>
          THE WEB
        </h1>

        <p className='hero-subtitle'>
          We craft digital experiences that push boundaries, 
          combining cutting-edge technology with bold design 
          to build products that define tomorrow.
        </p>

        <div className='hero-actions'>
          <a href='#work' className='btn-primary'>
            Explore Our Work
            <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2.5'>
              <path d='M5 12h14M12 5l7 7-7 7'/>
            </svg>
          </a>
          <a href='#about' className='btn-secondary'>
            <svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'>
              <circle cx='12' cy='12' r='10'/><polygon points='10,8 16,12 10,16'/>
            </svg>
            Watch Showreel
          </a>
        </div>
      </div>

      <div className='hero-scroll'>
        <div className='scroll-line' />
        <span className='scroll-text'>Scroll</span>
      </div>
    </section>
  )
}
