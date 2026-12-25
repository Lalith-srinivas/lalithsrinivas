import SpokenText from './SpokenText'
import './FooterPoster.css'

export default function FooterPoster() {
  return (
    <footer className="end-footer" id="footer" aria-label="The End Footer">
      <div className="end-grain" aria-hidden="true" />

      {/* Soaring Manga Bird Accent */}
      <div className="end-bird" aria-hidden="true" data-reveal="">
        <svg viewBox="0 0 140 70" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 22c18 2 34 8 46 20 5-10 14-18 26-22 14-5 28-4 44 2-12 6-24 12-34 20-8 7-15 11-24 11-8 0-15-4-22-11-11-9-23-16-36-20Z" fill="rgba(216,213,206,0.12)" />
          <path d="M22 25c14 3 26 9 36 17M42 30c8 4 14 9 18 14M96 22c-10 4-19 10-26 18M112 22c-11 4-21 10-29 17" strokeWidth="1.1" opacity="0.7" />
        </svg>
      </div>

      {/* Centerpiece "The End" */}
      <div className="end-title-wrap" data-reveal="" style={{ '--reveal-delay': '100ms' }}>
        <h2 className="end-title">The End</h2>
      </div>

      {/* Bottom: Seated Manga Character + Quote Beside */}
      <div className="end-bottom-row">
        <div className="end-character-wrap" data-reveal="" style={{ '--reveal-delay': '160ms' }}>
          <img
            src="/images/footer-sitting.png"
            alt="Lalith Srinivas sitting with his laptop in manga style"
            className="end-character-img"
          />
        </div>

        <div className="end-quote-wrap" data-reveal="" style={{ '--reveal-delay': '220ms' }}>
          <span className="end-quote-rule" aria-hidden="true" />
          <blockquote className="end-quote">
            <SpokenText sectionId="footer" text="“The journey is unfinished.”" />
          </blockquote>
          <span className="end-caption">LALITH SRINIVAS // VOL. 01</span>
        </div>
      </div>
    </footer>
  )
}
