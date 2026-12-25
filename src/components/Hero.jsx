import './Hero.css'

export default function Hero() {
  return (
    <section className="hero-poster" id="home" aria-label="Hero">
      <div className="hero-grain" aria-hidden="true" />

      {/* ===== DESKTOP POSTER LAYOUT ===== */}
      <div className="hero-desktop">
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

        <div className="hero-stage">
          <div
            className="hero-name-wrap"
            aria-label="Lalith Srinivas"
            data-reveal=""
            style={{ '--reveal-delay': '100ms' }}
          >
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

        <div className="hero-side hero-side-left" aria-hidden="true">
          <span>LALITH SRINIVAS</span>
          <span className="hero-side-line" />
        </div>

        <div className="hero-side hero-side-right" aria-hidden="true">
          <span>AI ENGINEER</span>
          <span className="hero-side-line" />
        </div>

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
      </div>

      {/* ===== MOBILE MANGA CHARACTER SHEET (Gojo / Yuta Inspired) ===== */}
      <div className="hero-mobile-sheet">
        <header className="m-sheet-header">
          <div className="m-sheet-title-row">
            <h1 className="m-sheet-title">LALITH SRINIVAS</h1>
          </div>
          <div className="m-sheet-subrow">
            <span className="m-sheet-role">AI ENGINEER // FOUNDER OF WEBRYZA</span>
            <span className="m-sheet-jp" aria-hidden="true">ラリス・スリニバス</span>
          </div>
        </header>

        <div className="m-sheet-grid">
          {/* Left Column: Dark Dossier Card + Close-Up Eyes Panel */}
          <div className="m-sheet-left">
            <div className="m-dossier-card">
              <div className="m-dossier-heading">
                <span>LALITH</span>
                <span>SRINIVAS</span>
              </div>
              <p className="m-dossier-text">
                Aspiring AI Engineer &amp; Founder of WebRyza. Building intelligent
                systems with Python, FastAPI, MongoDB, and modern web tech.
              </p>
            </div>

            <div className="m-panel-box">
              <img
                src="/images/about-panel-eyes.png"
                alt="Lalith Srinivas focused eyes manga panel"
              />
            </div>

            <div className="m-quote-box">
              <p>“Every line of code is another step towards the person I want to become.”</p>
            </div>
          </div>

          {/* Right Column: Vertical Tag + Star Accents + Main Portrait */}
          <div className="m-sheet-right">
            <div className="m-right-top">
              <svg className="m-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4L12 1Z" />
              </svg>
              <div className="m-jp-box" aria-hidden="true">
                AI開発者
              </div>
            </div>

            <div className="m-main-figure">
              <img
                src="/images/hero-protagonist.jpg"
                alt="Lalith Srinivas manga protagonist"
              />
            </div>

            <div className="m-right-bottom">
              <svg className="m-star m-star-sm" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 1l2.4 8.6L23 12l-8.6 2.4L12 23l-2.4-8.6L1 12l8.6-2.4L12 1Z" />
              </svg>
              <span className="m-est-badge">EST. 2026</span>
            </div>
          </div>
        </div>

        <footer className="m-sheet-footer">
          <a href="#about" className="m-sheet-cta">
            READ CHAPTER 01 ↓
          </a>
        </footer>
      </div>
    </section>
  )
}
