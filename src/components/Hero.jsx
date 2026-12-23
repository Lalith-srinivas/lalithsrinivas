import './Hero.css'

export default function Hero() {
  return (
    <section className="hero-poster" id="home" aria-label="Hero">
      <div className="hero-grain" aria-hidden="true" />

      {/* Top Editorial Header */}
      <header className="hero-header" data-reveal="">
        <div className="hero-crest" aria-hidden="true">
          <svg viewBox="0 0 48 48" width="26" height="26" fill="none">
            <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.5" />
            <circle cx="24" cy="24" r="9" stroke="currentColor" strokeWidth="1.5" />
            <path
              d="M24 4v5M24 39v5M4 24h5M39 24h5M9.86 9.86l3.54 3.54M34.6 34.6l3.54 3.54M38.14 9.86L34.6 13.4M13.4 34.6l-3.54 3.54"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </svg>
        </div>

        <div className="hero-role-row">
          <span className="hero-rule" aria-hidden="true" />
          <p className="hero-role">AI ENGINEER</p>
          <span className="hero-rule" aria-hidden="true" />
        </div>

        <blockquote className="hero-quote">
          “Every line of code is another step towards the person I want to become.”
        </blockquote>
      </header>

      {/* Center Layered Manga Poster Stage */}
      <div className="hero-stage">
        <div className="hero-name-wrap" aria-label="Lalith Srinivas" data-reveal="" style={{ '--reveal-delay': '100ms' }}>
          <h1 className="hero-name-main">LALITH</h1>
          <span className="hero-name-sub">SRINIVAS</span>
        </div>

        <div className="hero-portrait-wrap" data-reveal="" style={{ '--reveal-delay': '180ms' }}>
          <img
            src="/images/portrait-cutout.png"
            alt="Lalith Srinivas manga portrait"
            className="hero-portrait"
          />
        </div>
      </div>

      {/* Left & Right Vertical Margin Labels */}
      <div className="hero-side hero-side-left" aria-hidden="true">
        <span>LALITH SRINIVAS</span>
        <span className="hero-side-line" />
      </div>

      <div className="hero-side hero-side-right" aria-hidden="true">
        <span>AI ENGINEER</span>
        <span className="hero-side-line" />
      </div>

      {/* Bottom Corner Stamps */}
      <div className="hero-stamp-left" aria-hidden="true">
        <span>EST.</span>
        <span>2026</span>
      </div>

      <div className="hero-stamp-right" aria-hidden="true">
        <span>INTELLIGENCE</span>
        <span>DISCIPLINE</span>
        <span>UNWAVERING CRAFT</span>
        <div className="hero-diamonds">
          <span />
          <span />
        </div>
      </div>
    </section>
  )
}
